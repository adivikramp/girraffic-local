using Girraffic.Api.Services;

namespace Girraffic.Api.Infrastructure;

public class NoOpEmailService : IEmailService
{
    private readonly ILogger<NoOpEmailService> _logger;

    public NoOpEmailService(ILogger<NoOpEmailService> logger)
    {
        _logger = logger;
    }

    public Task SendMagicLinkAsync(string email, string magicLinkUrl)
    {
        _logger.LogInformation("NoOpEmailService: SendMagicLinkAsync called for {Email} with URL {Url}", email, magicLinkUrl);
        return Task.CompletedTask;
    }

    public Task SendPasswordResetAsync(string email, string resetUrl)
    {
        _logger.LogInformation("NoOpEmailService: SendPasswordResetAsync called for {Email} with URL {Url}", email, resetUrl);
        return Task.CompletedTask;
    }
}
