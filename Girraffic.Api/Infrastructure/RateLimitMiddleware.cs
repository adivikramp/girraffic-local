using Girraffic.Api.Services;
using System.Net;

namespace Girraffic.Api.Infrastructure;

public class RateLimitMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<RateLimitMiddleware> _logger;

    public RateLimitMiddleware(RequestDelegate next, ILogger<RateLimitMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context, IRateLimiterService rateLimiter)
    {
        var ip = context.Connection.RemoteIpAddress;
        
        // Skip loopback (localhost)
        if (ip != null && IPAddress.IsLoopback(ip))
        {
            await _next(context);
            return;
        }

        var ipString = ip?.ToString() ?? "unknown";
        var path = context.Request.Path.Value?.ToLowerInvariant() ?? "";

        int capacity;
        double refillRate;

        // Determine tier based on path
        if (path.StartsWith("/magic-link") || path.StartsWith("/login") || path.Contains("/auth/"))
        {
            // Auth endpoints: 10 tokens / 60 seconds (0.166... per sec)
            capacity = 10;
            refillRate = 10.0 / 60.0;
        }
        else
        {
            // General endpoints: 100 tokens / 60 seconds (1.66... per sec)
            capacity = 100;
            refillRate = 100.0 / 60.0;
        }

        var result = await rateLimiter.CheckRateLimitAsync(ipString, capacity, refillRate);

        context.Response.OnStarting(() =>
        {
            context.Response.Headers["X-RateLimit-Limit"] = result.Limit.ToString();
            context.Response.Headers["X-RateLimit-Remaining"] = result.Remaining.ToString();
            
            if (!result.IsAllowed)
            {
                context.Response.Headers["Retry-After"] = result.RetryAfterSeconds.ToString();
            }
            
            return Task.CompletedTask;
        });

        if (!result.IsAllowed)
        {
            _logger.LogWarning("Rate limit exceeded for IP {IP}. Path: {Path}", ipString, path);
            context.Response.StatusCode = StatusCodes.Status429TooManyRequests;
            await context.Response.WriteAsJsonAsync(new { error = "Too many requests. Please try again later." });
            return;
        }

        await _next(context);
    }
}
