using Girraffic.Api.Data;
using Girraffic.Api.Data.Repositories;
using Girraffic.Api.Infrastructure;
using Girraffic.Api.Services;
using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.Extensions.Diagnostics.HealthChecks;
using Npgsql;
using Serilog;
using Serilog.Formatting.Elasticsearch;
using System.Data;
using System.Text.Json;

// ── Bootstrap logger: captures startup errors before full config loads ──────
Log.Logger = new LoggerConfiguration()
    .WriteTo.Console()
    .CreateBootstrapLogger();

try
{
    Log.Information("Starting Girraffic.Api...");

    var builder = WebApplication.CreateBuilder(args);

    // ── Resolve Axiom token: appsettings overrides first, fallback to env var ──
    var axiomToken = builder.Configuration["Axiom:Token"] is { Length: > 0 } t
        ? t
        : Environment.GetEnvironmentVariable("AXIOM_TOKEN")!;

    var axiomDataset = builder.Configuration["Axiom:Dataset"] ?? "girraffic-logs";
    var axiomIngestUrl = $"https://api.axiom.co/v1/datasets/{axiomDataset}/ingest";

    // ── Full Serilog configuration ───────────────────────────────────────────
    builder.Host.UseSerilog((ctx, services, config) =>
    {
        config
            .ReadFrom.Configuration(ctx.Configuration)
            .ReadFrom.Services(services)
            .Enrich.FromLogContext()
            .Enrich.WithProperty("service", "api")
            .Enrich.WithProperty("env", ctx.HostingEnvironment.EnvironmentName)
            .WriteTo.Console();

        if (!string.IsNullOrEmpty(axiomToken))
        {
            config.WriteTo.Http(
                requestUri: axiomIngestUrl,
                queueLimitBytes: null,
                textFormatter: new ElasticsearchJsonFormatter(
                    renderMessageTemplate: false,
                    inlineFields: true),
                httpClient: new AxiomHttpClient(axiomToken));
        }
        else
        {
            Log.Warning("AXIOM_TOKEN is not set — Axiom sink disabled.");
        }
    });

    // ── Service registration ─────────────────────────────────────────────────
    builder.Services.AddEndpointsApiExplorer();
    builder.Services.AddSwaggerGen();
    builder.Services.AddControllers();

    var postgresConnString = builder.Configuration.GetConnectionString("DefaultConnection");
    if (!string.IsNullOrEmpty(postgresConnString))
    {
        builder.Services.AddSingleton<IDbConnectionFactory>(new DbConnectionFactory(postgresConnString));
        builder.Services.AddScoped<IDbConnection>(sp => sp.GetRequiredService<IDbConnectionFactory>().CreateConnection());
    }

    var redisConnString = builder.Configuration.GetConnectionString("RedisConnection");
    if (!string.IsNullOrEmpty(redisConnString))
    {
        builder.Services.AddSingleton<StackExchange.Redis.IConnectionMultiplexer>(sp => 
            StackExchange.Redis.ConnectionMultiplexer.Connect(redisConnString));

        builder.Services.AddStackExchangeRedisCache(options =>
        {
            options.Configuration = redisConnString;
        });
    }

    builder.Services.AddScoped<IUserRepository, UserRepository>();
    builder.Services.AddScoped<IMagicLinkRepository, MagicLinkRepository>();
    builder.Services.AddScoped<ISessionRepository, SessionRepository>();
    builder.Services.AddScoped<IUserPasswordRepository, UserPasswordRepository>();
    builder.Services.AddScoped<IProjectRepository, ProjectRepository>();
    builder.Services.AddScoped<ITemplateRepository, TemplateRepository>();
    builder.Services.AddScoped<IApiKeyRepository, ApiKeyRepository>();
    builder.Services.AddScoped<IImageJobRepository, ImageJobRepository>();
    builder.Services.AddScoped<IProjectTemplateRepository, ProjectTemplateRepository>();

    // ── Worker HTTP client ──────────────────────────────────────────────────
    var workerUrl = builder.Configuration["WorkerUrl"] ?? "http://localhost:3001";
    builder.Services.AddHttpClient<IJobService, JobService>(client =>
    {
        client.BaseAddress = new Uri(workerUrl);
        client.Timeout = TimeSpan.FromSeconds(10);
    });

    builder.Services.AddScoped<IAuthService, AuthService>();
    
    var emailProvider = builder.Configuration["Email:Provider"];
    if (emailProvider == "Resend")
    {
        builder.Services.AddScoped<IEmailService, ResendEmailService>();
    }
    else
    {
        builder.Services.AddScoped<IEmailService, SmtpEmailService>();
    }
    builder.Services.AddHttpClient<ResendEmailService>();

    builder.Services.AddSingleton<IRateLimiterService, RateLimiterService>();

    // ── Background services ───────────────────────────────────────────────────
    if (!string.IsNullOrEmpty(redisConnString))
        builder.Services.AddHostedService<ImageCompletionConsumer>();

    // ── Health checks ────────────────────────────────────────────────────────
    // /health        → 200 OK / 503  (used by Railway healthcheck)
    // /health/detail → full JSON breakdown of each dependency
    var healthChecks = builder.Services.AddHealthChecks();

    if (!string.IsNullOrEmpty(postgresConnString))
        healthChecks.AddNpgSql(
            connectionString: postgresConnString,
            name: "postgres",
            tags: ["db", "ready"]);

    if (!string.IsNullOrEmpty(redisConnString))
        healthChecks.AddRedis(
            redisConnectionString: redisConnString,
            name: "redis",
            tags: ["cache", "ready"]);

    var app = builder.Build();

    // ── Middleware pipeline ──────────────────────────────────────────────────
    app.UseSerilogRequestLogging(); // auto-log every HTTP request

    if (app.Environment.IsDevelopment())
    {
        app.UseSwagger();
        app.UseSwaggerUI();
    }

    app.UseHttpsRedirection();

    app.UseMiddleware<RateLimitMiddleware>();
    app.UseMiddleware<SessionMiddleware>();

    // ── Health check endpoints ───────────────────────────────────────────────
    // Simple liveness probe — Railway uses this. Returns 200 or 503, no body.
    app.MapHealthChecks("/health", new HealthCheckOptions
    {
        ResultStatusCodes =
        {
            [HealthStatus.Healthy]   = StatusCodes.Status200OK,
            [HealthStatus.Degraded]  = StatusCodes.Status200OK,
            [HealthStatus.Unhealthy] = StatusCodes.Status503ServiceUnavailable
        },
        ResponseWriter = (ctx, _) =>
        {
            ctx.Response.ContentType = "text/plain";
            return ctx.Response.WriteAsync("OK");
        }
    });

    // Detailed readiness probe — full JSON per dependency (for dashboards / ops)
    app.MapHealthChecks("/health/detail", new HealthCheckOptions
    {
        ResponseWriter = async (ctx, report) =>
        {
            ctx.Response.ContentType = "application/json";
            var result = new
            {
                status  = report.Status.ToString(),
                checks  = report.Entries.Select(e => new
                {
                    name     = e.Key,
                    status   = e.Value.Status.ToString(),
                    duration = e.Value.Duration.TotalMilliseconds + "ms",
                    error    = e.Value.Exception?.Message
                }),
                totalDuration = report.TotalDuration.TotalMilliseconds + "ms"
            };
            await ctx.Response.WriteAsync(
                JsonSerializer.Serialize(result, new JsonSerializerOptions { WriteIndented = true }));
        }
    });

    // ── Endpoints ────────────────────────────────────────────────────────────
    var summaries = new[]
    {
        "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
    };

    app.MapGet("/weatherforecast", () =>
    {
        var forecast = Enumerable.Range(1, 5).Select(index =>
            new WeatherForecast(
                DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
                Random.Shared.Next(-20, 55),
                summaries[Random.Shared.Next(summaries.Length)]))
            .ToArray();
        return forecast;
    })
    .WithName("GetWeatherForecast")
    .WithOpenApi();

    app.MapControllers();

    app.Run();
}
catch (Exception ex)
{
    Log.Fatal(ex, "Girraffic.Api terminated unexpectedly.");
}
finally
{
    await Log.CloseAndFlushAsync();
}

record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary)
{
    public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
}
