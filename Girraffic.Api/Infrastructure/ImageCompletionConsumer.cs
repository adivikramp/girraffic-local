using Girraffic.Api.Data.Repositories;
using StackExchange.Redis;
using System.Text.Json;

namespace Girraffic.Api.Infrastructure;

/// <summary>
/// Long-running background service that reads completed image job results
/// from the "image-completion-queue" Redis list via BRPOP.
///
/// The TypeScript worker pushes: { jobId, imageUrl, status, errorMessage }
/// This service updates image_jobs accordingly.
///
/// Runs in parallel with the HTTP callback endpoint as a resilience measure —
/// whichever arrives first wins (idempotent UPDATE).
/// </summary>
public class ImageCompletionConsumer : BackgroundService
{
    private const string QueueName = "image-completion-queue";

    private readonly IConnectionMultiplexer _redis;
    private readonly IServiceScopeFactory _scopeFactory;
    private readonly ILogger<ImageCompletionConsumer> _logger;

    public ImageCompletionConsumer(
        IConnectionMultiplexer redis,
        IServiceScopeFactory scopeFactory,
        ILogger<ImageCompletionConsumer> logger)
    {
        _redis = redis;
        _scopeFactory = scopeFactory;
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        _logger.LogInformation("ImageCompletionConsumer started, listening on '{Queue}'", QueueName);

        // Resolve one Redis server endpoint to issue BRPOP commands against.
        // IDatabase.ListRightPopAsync is non-blocking; real BRPOP requires IServer.ExecuteAsync.
        var server = _redis.GetServers().FirstOrDefault(s => s.IsConnected);
        if (server is null)
        {
            _logger.LogError("ImageCompletionConsumer: no connected Redis server found — exiting");
            return;
        }

        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                // BRPOP <key> <timeout>
                // Returns an array: [key, value]  or null on timeout.
                var result = await server.ExecuteAsync("BRPOP", QueueName, "5");

                if (result.IsNull)
                    continue;

                // The result is a two-element array: [listKey, message]
                var parts = (RedisResult[])result!;
                if (parts.Length < 2 || parts[1].IsNull)
                    continue;

                var message = (string)parts[1]!;
                if (message is not null)
                    await HandleMessageAsync(message, stoppingToken);
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                break;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Unexpected error in ImageCompletionConsumer loop");
                await Task.Delay(TimeSpan.FromSeconds(2), stoppingToken);
            }
        }

        _logger.LogInformation("ImageCompletionConsumer stopped");
    }

    private async Task HandleMessageAsync(string message, CancellationToken ct)
    {
        CompletionMessage? payload;
        try
        {
            payload = JsonSerializer.Deserialize<CompletionMessage>(message,
                new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
        }
        catch (JsonException ex)
        {
            _logger.LogError(ex, "Failed to deserialise completion message: {Message}", message);
            return;
        }

        if (payload is null || payload.JobId == Guid.Empty)
        {
            _logger.LogWarning("Received malformed completion message, skipping: {Message}", message);
            return;
        }

        // Create a DI scope so we can resolve scoped services (IImageJobRepository)
        await using var scope = _scopeFactory.CreateAsyncScope();
        var repo = scope.ServiceProvider.GetRequiredService<IImageJobRepository>();

        try
        {
            await repo.SetStatusAsync(
                payload.JobId,
                payload.Status,
                imageUrl: payload.ImageUrl,
                errorMessage: payload.ErrorMessage);

            if (payload.Status == "completed")
                _logger.LogInformation(
                    "Job {JobId} completed via Redis queue — imageUrl: {ImageUrl}",
                    payload.JobId, payload.ImageUrl);
            else
                _logger.LogWarning(
                    "Job {JobId} failed via Redis queue — error: {ErrorMessage}",
                    payload.JobId, payload.ErrorMessage);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to update image_jobs for job {JobId}", payload.JobId);
        }
    }

    private sealed record CompletionMessage(
        Guid JobId,
        string Status,
        string? ImageUrl,
        string? ErrorMessage);
}
