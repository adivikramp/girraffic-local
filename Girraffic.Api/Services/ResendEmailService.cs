using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json.Serialization;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace Girraffic.Api.Services;

public class ResendEmailService : IEmailService
{
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;
    private readonly ILogger<ResendEmailService> _logger;

    public ResendEmailService(
        HttpClient httpClient,
        IConfiguration configuration,
        ILogger<ResendEmailService> logger)
    {
        _httpClient = httpClient;
        _configuration = configuration;
        _logger = logger;
    }

    public async Task SendMagicLinkAsync(string email, string magicLinkUrl)
    {
        var htmlBody = EmailTemplateHelper.BuildMagicLinkEmail(magicLinkUrl);
        await SendEmailAsync(email, "Your Girraffic login link", htmlBody, "magic link");
    }

    public async Task SendPasswordResetAsync(string email, string resetUrl)
    {
        var htmlBody = EmailTemplateHelper.BuildPasswordResetEmail(resetUrl);
        await SendEmailAsync(email, "Reset your Girraffic password", htmlBody, "password reset");
    }

    private async Task SendEmailAsync(string email, string subject, string htmlBody, string emailType)
    {
        var apiKey = Environment.GetEnvironmentVariable("RESEND_API_KEY");
        if (string.IsNullOrEmpty(apiKey))
        {
            apiKey = _configuration["Email:Resend:ApiKey"];
            if (string.IsNullOrEmpty(apiKey))
            {
                _logger.LogWarning("Resend API Key is not set via environment variable RESEND_API_KEY or configuration.");
            }
        }

        var fromEmail = _configuration["Email:Resend:FromEmail"] ?? "noreply@girraffic.com";
        var fromName = _configuration["Email:Resend:FromName"] ?? "Girraffic";

        var payload = new
        {
            from = $"{fromName} <{fromEmail}>",
            to = new[] { email },
            subject,
            html = htmlBody
        };

        using var request = new HttpRequestMessage(HttpMethod.Post, "https://api.resend.com/emails");
        request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", apiKey ?? string.Empty);
        request.Content = JsonContent.Create(payload);

        try
        {
            _logger.LogInformation("Sending {EmailType} email to {Email} via Resend...", emailType, email);
            using var response = await _httpClient.SendAsync(request);

            if (response.IsSuccessStatusCode)
            {
                var resBody = await response.Content.ReadFromJsonAsync<ResendResponse>();
                _logger.LogInformation("Successfully sent {EmailType} email to {Email} via Resend. Email ID: {Id}", emailType, email, resBody?.Id);
            }
            else
            {
                var errBody = await response.Content.ReadAsStringAsync();
                _logger.LogError("Failed to send {EmailType} email to {Email} via Resend. Status: {Status}, Error: {Error}", emailType, email, response.StatusCode, errBody);
                throw new HttpRequestException($"Resend API returned error status: {response.StatusCode}. Details: {errBody}");
            }
        }
        catch (Exception ex)
        {
            if (ex is not HttpRequestException)
            {
                _logger.LogError(ex, "Exception occurred while sending {EmailType} email to {Email} via Resend.", emailType, email);
            }
            throw;
        }
    }

    private class ResendResponse
    {
        [JsonPropertyName("id")]
        public string? Id { get; set; }
    }
}
