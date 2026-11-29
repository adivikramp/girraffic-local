using Girraffic.Api.Data.Repositories;
using Girraffic.Api.Models.Auth;
using Girraffic.Api.Models.Templates;
using Microsoft.AspNetCore.Mvc;

namespace Girraffic.Api.Controllers;

[ApiController]
[Route("api/templates")]
public class TemplatesController : ControllerBase
{
    private readonly ITemplateRepository _templateRepository;
    private readonly IApiKeyRepository _apiKeyRepository;
    private readonly ILogger<TemplatesController> _logger;

    public TemplatesController(
        ITemplateRepository templateRepository,
        IApiKeyRepository apiKeyRepository,
        ILogger<TemplatesController> logger)
    {
        _templateRepository = templateRepository;
        _apiKeyRepository = apiKeyRepository;
        _logger = logger;
    }

    // GET /api/templates?page=1&limit=50&search=banner&tag=ecommerce
    [HttpGet]
    public async Task<IActionResult> GetTemplates(
        [FromQuery] int page = 1,
        [FromQuery] int limit = 50,
        [FromQuery] string? search = null,
        [FromQuery] string? tag = null)
    {
        var caller = await ResolveCallerAsync(HttpContext);
        if (caller is null)
            return Unauthorized(new { error = "Unauthorized" });

        // Clamp & validate pagination
        if (page < 1) page = 1;
        if (limit < 1 || limit > 50) limit = 50;

        var (templates, total) = await _templateRepository.GetPagedAsync(page, limit, search, tag);

        return Ok(new
        {
            templates = templates.Select(ToResponse),
            pagination = new
            {
                page,
                limit,
                total,
                has_more = (page * limit) < total
            }
        });
    }

    // GET /api/templates/{slug}
    [HttpGet("{slug}")]
    public async Task<IActionResult> GetTemplate(string slug)
    {
        var caller = await ResolveCallerAsync(HttpContext);
        if (caller is null)
            return Unauthorized(new { error = "Unauthorized" });

        if (string.IsNullOrWhiteSpace(slug))
            return BadRequest(new { error = "Slug is required" });

        var template = await _templateRepository.GetBySlugAsync(slug.Trim().ToLowerInvariant());
        if (template is null)
            return NotFound(new { error = "Template not found" });

        return Ok(ToResponse(template));
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    /// <summary>
    /// Resolves the caller from either:
    ///   1. Session cookie  — already populated by SessionMiddleware into HttpContext.Items["User"]
    ///   2. Bearer API key  — Authorization: Bearer grf_xxxx
    /// Returns null if neither method yields a valid identity.
    /// </summary>
    private async Task<User?> ResolveCallerAsync(HttpContext context)
    {
        // 1. Session cookie (checked first — cheaper, no DB hit)
        if (context.Items["User"] is User sessionUser)
            return sessionUser;

        // 2. Bearer token
        var authHeader = context.Request.Headers.Authorization.FirstOrDefault();
        if (authHeader is not null && authHeader.StartsWith("Bearer ", StringComparison.OrdinalIgnoreCase))
        {
            var rawKey = authHeader["Bearer ".Length..].Trim();
            if (!string.IsNullOrEmpty(rawKey))
            {
                var (user, _) = await _apiKeyRepository.GetUserByApiKeyAsync(rawKey);
                return user;
            }
        }

        return null;
    }

    /// <summary>
    /// Projects a Template onto the public response shape.
    /// s3_key and user_id are intentionally excluded.
    /// </summary>
    private static object ToResponse(Template t) => new
    {
        id = t.Id,
        name = t.Name,
        slug = t.Slug,
        description = t.Description,
        thumbnail_url = t.ThumbnailUrl,
        variables = t.Variables,
        sizes = t.Sizes,
        tags = t.Tags,
        created_at = t.CreatedAt
    };
}
