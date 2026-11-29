using Girraffic.Api.Data.Repositories;
using Girraffic.Api.Models.Auth;
using System.Security.Cryptography;
using System.Text;

namespace Girraffic.Api.Services;

public class AuthService : IAuthService
{
    private readonly IUserRepository _userRepository;
    private readonly IMagicLinkRepository _magicLinkRepository;
    private readonly ISessionRepository _sessionRepository;
    private readonly IUserPasswordRepository _userPasswordRepository;
    private readonly ILogger<AuthService> _logger;

    public AuthService(
        IUserRepository userRepository,
        IMagicLinkRepository magicLinkRepository,
        ISessionRepository sessionRepository,
        IUserPasswordRepository userPasswordRepository,
        ILogger<AuthService> logger)
    {
        _userRepository = userRepository;
        _magicLinkRepository = magicLinkRepository;
        _sessionRepository = sessionRepository;
        _userPasswordRepository = userPasswordRepository;
        _logger = logger;
    }

    public async Task<string> GenerateMagicLinkAsync(string email)
    {
        var user = await _userRepository.GetByEmailAsync(email);

        Guid userId;
        if (user == null)
        {
            userId = await _userRepository.CreateAsync(email);
            _logger.LogInformation("New user registered via magic link: {Email} (UserId: {UserId})", email, userId);
        }
        else
        {
            userId = user.Id;
        }

        // Generate cryptographically secure random token (32 bytes, Base64Url encoded)
        var rawToken = GenerateSecureToken();
        var tokenHash = HashToken(rawToken);
        var expiresAt = DateTime.UtcNow.AddMinutes(15);

        // Store magic link
        await _magicLinkRepository.CreateAsync(userId, tokenHash, expiresAt);

        _logger.LogInformation("Magic link generated for {Email}", email);
        return rawToken;
    }

    public async Task<(User? User, string RawSessionToken)> VerifyMagicLinkAsync(string rawToken)
    {
        var tokenHash = HashToken(rawToken);

        // Retrieve magic link
        var magicLink = await _magicLinkRepository.GetByHashAsync(tokenHash);

        if (magicLink == null || magicLink.UsedAt != null || magicLink.ExpiresAt < DateTime.UtcNow)
        {
            _logger.LogWarning("Invalid magic link attempt for token hash {Hash}", tokenHash);
            return (null, string.Empty);
        }

        // Mark magic link as used
        var now = DateTime.UtcNow;
        await _magicLinkRepository.MarkAsUsedAsync(magicLink.Id, now);

        // Retrieve user
        var user = await _userRepository.GetByIdAsync(magicLink.UserId);
        if (user == null)
        {
            return (null, string.Empty);
        }

        // Generate session
        var rawSessionToken = GenerateSecureToken();
        var sessionTokenHash = HashToken(rawSessionToken);
        var expiresAt = DateTime.UtcNow.AddDays(28);

        await _sessionRepository.CreateAsync(user.Id, sessionTokenHash, expiresAt);

        _logger.LogInformation("Session created for user {UserId}", user.Id);
        return (user, rawSessionToken);
    }

    public async Task<bool> SetPasswordAsync(Guid userId, string password)
    {
        // Validation: minimum 8 characters, at least one uppercase, one lowercase, one number
        if (string.IsNullOrWhiteSpace(password) || password.Length < 8 ||
            !password.Any(char.IsUpper) || !password.Any(char.IsLower) || !password.Any(char.IsDigit))
        {
            return false;
        }

        // Hash with BCrypt work factor 12
        var passwordHash = BCrypt.Net.BCrypt.HashPassword(password, workFactor: 12);

        var user = await _userRepository.GetByIdAsync(userId);
        if (user == null)
        {
            return false;
        }

        if (user.HasPassword)
        {
            await _userPasswordRepository.UpdateAsync(userId, passwordHash);
        }
        else
        {
            await _userPasswordRepository.CreateAsync(userId, passwordHash);
            await _userRepository.UpdateHasPasswordAsync(userId, true);
        }

        _logger.LogInformation("Password updated successfully for user {UserId}", userId);
        return true;
    }

    public async Task<(User? User, string RawSessionToken)> LoginAsync(string email, string password)
    {
        var user = await _userRepository.GetByEmailAsync(email);

        string? dbHash = null;
        if (user != null && user.HasPassword)
        {
            dbHash = await _userPasswordRepository.GetPasswordHashByUserIdAsync(user.Id);
        }

        // Constant time verification to prevent timing attacks
        var dummyHash = BCrypt.Net.BCrypt.HashPassword("dummy_password", workFactor: 12);
        var hashToVerify = dbHash ?? dummyHash;
        var isPasswordCorrect = BCrypt.Net.BCrypt.Verify(password, hashToVerify);

        if (user == null || dbHash == null || !isPasswordCorrect)
        {
            _logger.LogWarning("Failed login attempt for {Email}", email);
            return (null, string.Empty);
        }

        // Create session
        var rawSessionToken = GenerateSecureToken();
        var sessionTokenHash = HashToken(rawSessionToken);
        var expiresAt = DateTime.UtcNow.AddDays(28);

        await _sessionRepository.CreateAsync(user.Id, sessionTokenHash, expiresAt);

        _logger.LogInformation("Session created for user {UserId}", user.Id);
        return (user, rawSessionToken);
    }

    public async Task LogoutAsync(string rawSessionToken)
    {
        if (string.IsNullOrEmpty(rawSessionToken)) return;

        var sessionTokenHash = HashToken(rawSessionToken);
        await _sessionRepository.DeleteByHashAsync(sessionTokenHash);

        _logger.LogInformation("Session deleted for session token hash {Hash}", sessionTokenHash);
    }

    public async Task<User?> GetUserBySessionTokenAsync(string rawSessionToken)
    {
        if (string.IsNullOrEmpty(rawSessionToken)) return null;

        var sessionTokenHash = HashToken(rawSessionToken);
        return await _sessionRepository.GetUserBySessionHashAsync(sessionTokenHash);
    }

    /// <summary>
    /// Generates a password-reset token for the given email.
    /// Returns the raw token if the user exists, or null if not (caller should
    /// always return 200 to prevent email enumeration).
    /// </summary>
    public async Task<string?> ForgotPasswordAsync(string email)
    {
        var user = await _userRepository.GetByEmailAsync(email);
        if (user == null)
        {
            _logger.LogInformation("Forgot-password requested for unknown email {Email} — ignored", email);
            return null;
        }

        var rawToken = GenerateSecureToken();
        var tokenHash = HashToken(rawToken);
        var expiresAt = DateTime.UtcNow.AddMinutes(15);

        await _magicLinkRepository.CreateAsync(user.Id, tokenHash, expiresAt, purpose: "password_reset");

        _logger.LogInformation("Password-reset token generated for user {UserId}", user.Id);
        return rawToken;
    }

    /// <summary>
    /// Validates the reset token and sets the new password.
    /// Returns false if the token is invalid/expired/used or if the password doesn't meet requirements.
    /// </summary>
    public async Task<bool> ResetPasswordAsync(string rawToken, string newPassword)
    {
        var tokenHash = HashToken(rawToken);
        var resetLink = await _magicLinkRepository.GetByHashAndPurposeAsync(tokenHash, "password_reset");

        if (resetLink == null || resetLink.UsedAt != null || resetLink.ExpiresAt < DateTime.UtcNow)
        {
            _logger.LogWarning("Invalid or expired password-reset token attempt");
            return false;
        }

        // Mark token as used before setting the password (prevents replay)
        await _magicLinkRepository.MarkAsUsedAsync(resetLink.Id, DateTime.UtcNow);

        var success = await SetPasswordAsync(resetLink.UserId, newPassword);
        if (!success)
        {
            _logger.LogWarning("Password-reset failed validation for user {UserId}", resetLink.UserId);
        }

        return success;
    }

    private string GenerateSecureToken()
    {
        var bytes = RandomNumberGenerator.GetBytes(32);
        return Convert.ToBase64String(bytes)
            .Replace("+", "-")
            .Replace("/", "_")
            .TrimEnd('=');
    }

    private string HashToken(string token)
    {
        var bytes = Encoding.UTF8.GetBytes(token);
        var hashBytes = SHA256.HashData(bytes);
        return Convert.ToHexString(hashBytes).ToLower();
    }
}
