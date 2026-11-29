using Girraffic.Api.Models.Auth;
using Girraffic.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace Girraffic.Api.Controllers;

[ApiController]
[Route("auth")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;
    private readonly IEmailService _emailService;
    private readonly IWebHostEnvironment _webHostEnvironment;
    private readonly ILogger<AuthController> _logger;

    public AuthController(
        IAuthService authService,
        IEmailService emailService,
        IWebHostEnvironment webHostEnvironment,
        ILogger<AuthController> logger)
    {
        _authService = authService;
        _emailService = emailService;
        _webHostEnvironment = webHostEnvironment;
        _logger = logger;
    }

    // 1. POST /auth/magic-link
    [HttpPost("magic-link")]
    public async Task<IActionResult> SendMagicLink([FromBody] MagicLinkRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email))
        {
            return BadRequest(new { error = "Email is required" });
        }

        try
        {
            var rawToken = await _authService.GenerateMagicLinkAsync(request.Email);

            var scheme = Request.Scheme;
            var host = Request.Host.ToUriComponent();
            var magicLinkUrl = $"{scheme}://{host}/auth/magic-link/verify?token={rawToken}";

            await _emailService.SendMagicLinkAsync(request.Email, magicLinkUrl);

            if (_webHostEnvironment.IsDevelopment())
            {
                return Ok(new { token = rawToken, message = "Magic link sent" });
            }

            return Ok(new { message = "Magic link sent" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in magic link flow for {Email}", request.Email);
            // Always return 200 OK to prevent email enumeration
            return Ok(new { message = "Magic link sent" });
        }
    }

    // 2. POST /auth/magic-link/verify
    [HttpPost("magic-link/verify")]
    public async Task<IActionResult> VerifyMagicLink([FromBody] VerifyMagicLinkRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Token))
        {
            return BadRequest(new { error = "Token is required" });
        }

        var (user, rawSessionToken) = await _authService.VerifyMagicLinkAsync(request.Token);
        if (user == null)
        {
            return BadRequest(new { error = "Invalid or expired magic link" });
        }

        SetSessionCookie(rawSessionToken);

        return Ok(new
        {
            user = new
            {
                id = user.Id,
                email = user.Email,
                name = user.Name,
                has_password = user.HasPassword
            }
        });
    }

    // 3. POST /auth/set-password
    [HttpPost("set-password")]
    public async Task<IActionResult> SetPassword([FromBody] SetPasswordRequest request)
    {
        var user = HttpContext.Items["User"] as User;
        if (user == null)
        {
            return Unauthorized(new { error = "Unauthorized" });
        }

        if (string.IsNullOrWhiteSpace(request.Password))
        {
            return BadRequest(new { error = "Password is required" });
        }

        var success = await _authService.SetPasswordAsync(user.Id, request.Password);
        if (!success)
        {
            return BadRequest(new { error = "Password must be at least 8 characters and contain at least one uppercase letter, one lowercase letter, and one number." });
        }

        return Ok(new { message = "Password set successfully" });
    }

    // 4. POST /auth/login
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
        {
            return BadRequest(new { error = "Email and password are required" });
        }

        var (user, rawSessionToken) = await _authService.LoginAsync(request.Email, request.Password);
        if (user == null)
        {
            return Unauthorized(new { error = "Invalid email or password" });
        }

        SetSessionCookie(rawSessionToken);

        return Ok(new
        {
            user = new
            {
                id = user.Id,
                email = user.Email,
                name = user.Name,
                has_password = user.HasPassword
            }
        });
    }

    // 5. POST /auth/logout
    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        var user = HttpContext.Items["User"] as User;
        if (user == null)
        {
            return Unauthorized(new { error = "Unauthorized" });
        }

        if (Request.Cookies.TryGetValue("session", out var sessionToken))
        {
            await _authService.LogoutAsync(sessionToken);
        }

        ClearSessionCookie();

        return Ok(new { message = "Logged out" });
    }

    // 6. GET /auth/me
    [HttpGet("me")]
    public async Task<IActionResult> GetMe()
    {
        var user = HttpContext.Items["User"] as User;
        if (user == null)
        {
            return Unauthorized(new { error = "Unauthorized" });
        }

        return Ok(new
        {
            user = new
            {
                id = user.Id,
                email = user.Email,
                name = user.Name,
                has_password = user.HasPassword
            }
        });
    }

    // 7. POST /auth/forgot-password
    [HttpPost("forgot-password")]
    public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email))
        {
            return BadRequest(new { error = "Email is required" });
        }

        try
        {
            var rawToken = await _authService.ForgotPasswordAsync(request.Email);

            // Only send the email if the user exists — but always return 200
            // to prevent leaking whether an account exists for this email.
            if (rawToken != null)
            {
                var scheme = Request.Scheme;
                var host = Request.Host.ToUriComponent();
                var resetUrl = $"{scheme}://{host}/auth/reset-password?token={rawToken}";

                await _emailService.SendPasswordResetAsync(request.Email, resetUrl);

                if (_webHostEnvironment.IsDevelopment())
                {
                    return Ok(new { token = rawToken, message = "Password reset email sent" });
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in forgot-password flow for {Email}", request.Email);
        }

        return Ok(new { message = "If an account with that email exists, a password reset link has been sent." });
    }

    // 8. POST /auth/reset-password
    [HttpPost("reset-password")]
    public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Token))
        {
            return BadRequest(new { error = "Token is required" });
        }

        if (string.IsNullOrWhiteSpace(request.Password))
        {
            return BadRequest(new { error = "Password is required" });
        }

        var success = await _authService.ResetPasswordAsync(request.Token, request.Password);
        if (!success)
        {
            return BadRequest(new { error = "Invalid or expired reset token, or password does not meet requirements (min 8 chars, uppercase, lowercase, number)." });
        }

        return Ok(new { message = "Password reset successfully. You can now log in with your new password." });
    }

    private void SetSessionCookie(string rawSessionToken)
    {
        var cookieOptions = new CookieOptions
        {
            HttpOnly = true,
            Secure = !_webHostEnvironment.IsDevelopment(),
            SameSite = SameSiteMode.Strict,
            Path = "/",
            MaxAge = TimeSpan.FromDays(28)
        };
        Response.Cookies.Append("session", rawSessionToken, cookieOptions);
    }

    private void ClearSessionCookie()
    {
        var cookieOptions = new CookieOptions
        {
            HttpOnly = true,
            Secure = !_webHostEnvironment.IsDevelopment(),
            SameSite = SameSiteMode.Strict,
            Path = "/",
            MaxAge = TimeSpan.Zero
        };
        Response.Cookies.Append("session", "", cookieOptions);
    }
}

public record MagicLinkRequest(string Email);
public record VerifyMagicLinkRequest(string Token);
public record SetPasswordRequest(string Password);
public record LoginRequest(string Email, string Password);
public record ForgotPasswordRequest(string Email);
public record ResetPasswordRequest(string Token, string Password);
