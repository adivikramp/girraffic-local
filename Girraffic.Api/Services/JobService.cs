using System.Net.Http.Json;
using System.Text.Json;

namespace Girraffic.Api.Services;

public class JobService : IJobService
{
    private readonly HttpClient _httpClient;
    private readonly ILogger<JobService> _logger;

    public JobService(HttpClient httpClient, ILogger<JobService> logger)
    {
        _httpClient = httpClient;
        _logger = logger;
    }

    public async Task<string> EnqueueImageJob(object payload)
    {
        var response = await _httpClient.PostAsJsonAsync("/internal/jobs", payload);
        response.EnsureSuccessStatusCode();

        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        return json.GetProperty("jobId").GetString()
            ?? throw new InvalidOperationException("Worker response missing jobId");
    }
}
