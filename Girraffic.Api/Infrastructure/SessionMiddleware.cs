using Girraffic.Api.Services;

namespace Girraffic.Api.Infrastructure;

public class SessionMiddleware
{
    private readonly RequestDelegate _next;

    public SessionMiddleware(RequestDelegate next)
    {
        _next = next;
    }

    public async Task InvokeAsync(HttpContext context, IAuthService authService)
    {
        if (context.Request.Cookies.TryGetValue("session", out var sessionToken))
        {
            var user = await authService.GetUserBySessionTokenAsync(sessionToken);
            if (user != null)
            {
                context.Items["User"] = user;
            }
        }

        await _next(context);
    }
}
