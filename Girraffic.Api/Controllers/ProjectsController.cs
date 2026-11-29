using Girraffic.Api.Data.Repositories;
using Girraffic.Api.Models.Auth;
using Microsoft.AspNetCore.Mvc;
using System.Security.Cryptography;
using System.Text;

namespace Girraffic.Api.Controllers;

[ApiController]
[Route("api/projects")]
public class ProjectsController : ControllerBase
{
    private readonly IProjectRepository _projectRepository;
    private readonly ILogger<ProjectsController> _logger;

    public ProjectsController(
        IProjectRepository projectRepository,
        ILogger<ProjectsController> logger)
    {
        _projectRepository = projectRepository;
        _logger = logger;
    }

    // POST /api/projects
    [HttpPost]
    public async Task<IActionResult> CreateProject([FromBody] CreateProjectRequest request)
    {
        var user = GetCurrentUser(HttpContext);
        if (user is null)
            return Unauthorized(new { error = "Unauthorized" });

        if (string.IsNullOrWhiteSpace(request.Name))
            return BadRequest(new { error = "Name is required" });

        if (request.Name.Length > 100)
            return BadRequest(new { error = "Name must be 100 characters or fewer" });

        var projectId = await _projectRepository.CreateAsync(user.Id, request.Name.Trim(), request.Description?.Trim());

        var (rawKey, keyHash, keyPreview, signingSecret) = GenerateApiKey();
        await _projectRepository.CreateApiKeyAsync(projectId, keyHash, keyPreview, signingSecret);

        _logger.LogInformation("Project {ProjectId} created by user {UserId}", projectId, user.Id);

        return Ok(new
        {
            id = projectId,
            name = request.Name.Trim(),
            description = request.Description?.Trim(),
            api_key = rawKey,
            key_preview = keyPreview,
            created_at = DateTime.UtcNow
        });
    }

    // GET /api/projects
    [HttpGet]
    public async Task<IActionResult> GetProjects()
    {
        var user = GetCurrentUser(HttpContext);
        if (user is null)
            return Unauthorized(new { error = "Unauthorized" });

        var projects = await _projectRepository.GetAllByUserAsync(user.Id);

        return Ok(new
        {
            projects = projects.Select(p => new
            {
                id = p.Id,
                name = p.Name,
                description = p.Description,
                key_preview = p.KeyPreview,
                created_at = p.CreatedAt,
                updated_at = p.UpdatedAt
            })
        });
    }

    // GET /api/projects/{id}
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetProject(Guid id)
    {
        var user = GetCurrentUser(HttpContext);
        if (user is null)
            return Unauthorized(new { error = "Unauthorized" });

        var project = await _projectRepository.GetByIdAsync(id, user.Id);
        if (project is null)
        {
            _logger.LogWarning(
                "User {UserId} attempted to access project {ProjectId} — not found or unauthorized",
                user.Id, id);
            return NotFound(new { error = "Project not found" });
        }

        return Ok(new
        {
            id = project.Id,
            name = project.Name,
            description = project.Description,
            key_preview = project.KeyPreview,
            created_at = project.CreatedAt,
            updated_at = project.UpdatedAt
        });
    }

    // DELETE /api/projects/{id}
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> DeleteProject(Guid id)
    {
        var user = GetCurrentUser(HttpContext);
        if (user is null)
            return Unauthorized(new { error = "Unauthorized" });

        var deleted = await _projectRepository.DeleteAsync(id, user.Id);
        if (!deleted)
        {
            _logger.LogWarning(
                "User {UserId} attempted to delete project {ProjectId} — not found or unauthorized",
                user.Id, id);
            return NotFound(new { error = "Project not found" });
        }

        return Ok(new { message = "Project deleted" });
    }

    // POST /api/projects/{id}/regenerate-key
    [HttpPost("{id:guid}/regenerate-key")]
    public async Task<IActionResult> RegenerateKey(Guid id)
    {
        var user = GetCurrentUser(HttpContext);
        if (user is null)
            return Unauthorized(new { error = "Unauthorized" });

        // Verify ownership
        var project = await _projectRepository.GetByIdAsync(id, user.Id);
        if (project is null)
        {
            _logger.LogWarning(
                "User {UserId} attempted to regenerate key for project {ProjectId} — not found or unauthorized",
                user.Id, id);
            return NotFound(new { error = "Project not found" });
        }

        var (rawKey, keyHash, keyPreview, signingSecret) = GenerateApiKey();
        await _projectRepository.UpdateApiKeyAsync(id, keyHash, keyPreview, signingSecret);

        _logger.LogInformation(
            "API key regenerated for project {ProjectId} by user {UserId}", id, user.Id);

        return Ok(new
        {
            api_key = rawKey,
            key_preview = keyPreview
        });
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    private static User? GetCurrentUser(HttpContext context)
        => context.Items["User"] as User;

    /// <summary>
    /// Generates a new API key triple: raw key, SHA-256 hash, 16-char preview, and signing secret.
    /// Raw key format: "grf_" + Base64Url(32 random bytes)
    /// Signing secret: Base64Url(32 random bytes)
    /// </summary>
    private static (string RawKey, string KeyHash, string KeyPreview, string SigningSecret) GenerateApiKey()
    {
        var keyBytes = RandomNumberGenerator.GetBytes(32);
        var rawKey = "grf_" + Base64UrlEncode(keyBytes);

        var keyHashBytes = SHA256.HashData(Encoding.UTF8.GetBytes(rawKey));
        var keyHash = Convert.ToHexString(keyHashBytes).ToLowerInvariant();

        var keyPreview = rawKey[..16];

        var secretBytes = RandomNumberGenerator.GetBytes(32);
        var signingSecret = Base64UrlEncode(secretBytes);

        return (rawKey, keyHash, keyPreview, signingSecret);
    }

    private static string Base64UrlEncode(byte[] bytes)
        => Convert.ToBase64String(bytes)
            .TrimEnd('=')
            .Replace('+', '-')
            .Replace('/', '_');
}

public record CreateProjectRequest(string Name, string? Description);
