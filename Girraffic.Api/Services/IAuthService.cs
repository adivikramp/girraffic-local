using Girraffic.Api.Models.Auth;

namespace Girraffic.Api.Services;

public interface IAuthService
{
    Task<string> GenerateMagicLinkAsync(string email);
    Task<(User? User, string RawSessionToken)> VerifyMagicLinkAsync(string rawToken);
    Task<bool> SetPasswordAsync(Guid userId, string password);
    Task<(User? User, string RawSessionToken)> LoginAsync(string email, string password);
    Task LogoutAsync(string rawSessionToken);
    Task<User?> GetUserBySessionTokenAsync(string rawSessionToken);
    Task<string?> ForgotPasswordAsync(string email);
    Task<bool> ResetPasswordAsync(string rawToken, string newPassword);
}
