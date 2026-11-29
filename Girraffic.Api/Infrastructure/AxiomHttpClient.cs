using Serilog.Sinks.Http;

namespace Girraffic.Api.Infrastructure;

/// <summary>
/// Custom HTTP client for Serilog.Sinks.Http that automatically injects
/// the Axiom Bearer token into every log ingest request.
/// </summary>
public sealed class AxiomHttpClient : IHttpClient
{
    private readonly HttpClient _httpClient;
    private readonly string _bearerToken;

    public AxiomHttpClient(string bearerToken)
    {
        _bearerToken = bearerToken ?? throw new ArgumentNullException(nameof(bearerToken));
        _httpClient = new HttpClient();
        _httpClient.DefaultRequestHeaders.Add(
            "Authorization", $"Bearer {_bearerToken}");
    }

    public void Configure(IConfiguration configuration) { }

    public async Task<HttpResponseMessage> PostAsync(string requestUri, Stream contentStream,
        CancellationToken cancellationToken)
    {
        using var content = new StreamContent(contentStream);
        content.Headers.Add("Content-Type", "application/x-ndjson");
        return await _httpClient.PostAsync(requestUri, content, cancellationToken);
    }

    public void Dispose() => _httpClient.Dispose();
}
