namespace Girraffic.Api.Services;

public interface IEmailService
{
    Task SendMagicLinkAsync(string email, string magicLinkUrl);
    Task SendPasswordResetAsync(string email, string resetUrl);
}
