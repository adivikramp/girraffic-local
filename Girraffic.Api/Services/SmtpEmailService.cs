using System.Net;
using System.Net.Mail;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace Girraffic.Api.Services;

public class SmtpEmailService : IEmailService
{
    private readonly IConfiguration _configuration;
    private readonly ILogger<SmtpEmailService> _logger;

    public SmtpEmailService(IConfiguration configuration, ILogger<SmtpEmailService> logger)
    {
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

    private async Task SendEmailAsync(string toEmail, string subject, string htmlBody, string emailType)
    {
        var host = _configuration["Email:Smtp:Host"];
        var portStr = _configuration["Email:Smtp:Port"];
        var username = _configuration["Email:Smtp:Username"] ?? "team@girraffic.com";
        var fromName = _configuration["Email:Smtp:FromName"] ?? "Girraffic";

        if (string.IsNullOrEmpty(host))
        {
            throw new InvalidOperationException("SMTP Host configuration is missing.");
        }

        if (!int.TryParse(portStr, out var port))
        {
            port = 587;
        }

        var password = Environment.GetEnvironmentVariable("SMTP_PASSWORD");
        if (string.IsNullOrEmpty(password))
        {
            password = _configuration["Email:Smtp:Password"];
            if (string.IsNullOrEmpty(password))
            {
                _logger.LogWarning("SMTP Password is not set via environment variable SMTP_PASSWORD or configuration.");
            }
        }

        using var client = new SmtpClient(host, port)
        {
            EnableSsl = true,
            Credentials = new NetworkCredential(username, password)
        };

        using var mailMessage = new MailMessage
        {
            From = new MailAddress(username, fromName),
            Subject = subject,
            Body = htmlBody,
            IsBodyHtml = true
        };
        mailMessage.To.Add(toEmail);

        try
        {
            _logger.LogInformation("Sending {EmailType} email to {Email} via SMTP...", emailType, toEmail);
            await client.SendMailAsync(mailMessage);
            _logger.LogInformation("Successfully sent {EmailType} email to {Email} via SMTP.", emailType, toEmail);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to send {EmailType} email to {Email} via SMTP.", emailType, toEmail);
            throw;
        }
    }
}
