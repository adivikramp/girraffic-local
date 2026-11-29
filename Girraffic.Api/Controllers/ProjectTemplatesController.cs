using System.Text.Json;
using Girraffic.Api.Data.Repositories;
using Girraffic.Api.Models.Auth;
using Girraffic.Api.Models.Images;
using Girraffic.Api.Models.ProjectTemplates;
using Microsoft.AspNetCore.Mvc;

namespace Girraffic.Api.Controllers;

[ApiController]
[Route("api/projects/{projectId:guid}/templates")]
public class ProjectTemplatesController : ControllerBase
{
    private readonly IProjectTemplateRepository _projectTemplateRepository;
    private readonly IProjectRepository _projectRepository;
    private readonly ITemplateRepository _templateRepository;
    private readonly ILogger<ProjectTemplatesController> _logger;

    public ProjectTemplatesController(
        IProjectTemplateRepository projectTemplateRepository,
        IProjectRepository projectRepository,
        ITemplateRepository templateRepository,
        ILogger<ProjectTemplatesController> logger)
    {
        _projectTemplateRepository = projectTemplateRepository;
        _projectRepository = projectRepository;
        _templateRepository = templateRepository;
        _logger = logger;
    }

    // POST /api/projects/{projectId}/templates
    [HttpPost]
    public async Task<IActionResult> AddTemplate(Guid projectId, [FromBody] AddProjectTemplateRequest request)
    {
        var user = GetCurrentUser(HttpContext);
        if (user is null)
            return Unauthorized(new { error = "Unauthorized" });

        // Validate request
        if (string.IsNullOrWhiteSpace(request.Name))
            return BadRequest(new { error = "Name is required" });

        if (request.Name.Trim().Length > 100)
            return BadRequest(new { error = "Name must be 100 characters or fewer" });

        if (request.TemplateId == Guid.Empty)
            return BadRequest(new { error = "template_id is required" });

        // Verify project belongs to current user
        var project = await _projectRepository.GetByIdAsync(projectId, user.Id);
        if (project is null)
        {
            _logger.LogWarning(
                "User {UserId} attempted to add template to project {ProjectId} — not found or unauthorized",
                user.Id, projectId);
            return NotFound(new { error = "Project not found" });
        }

        // Verify template exists and is active
        var template = await _templateRepository.GetByIdAsync(request.TemplateId);
        if (template is null)
            return NotFound(new { error = "Template not found or is not active" });

        // Build default_modifications from template.variables
        var defaultModificationsJson = BuildDefaultModifications(template.VariablesJson);

        var id = await _projectTemplateRepository.CreateAsync(
            projectId,
            template.Id,
            request.Name.Trim(),
            defaultModificationsJson);

        _logger.LogInformation(
            "ProjectTemplate {Id} created in project {ProjectId} by user {UserId}",
            id, projectId, user.Id);

        // Fetch full row with JOIN for the response
        var created = await _projectTemplateRepository.GetByIdAsync(id, projectId);
        if (created is null)
            return StatusCode(500, new { error = "Failed to retrieve created project template" });

        return Ok(ToDetailResponse(created, lastJob: null));
    }

    // GET /api/projects/{projectId}/templates
    [HttpGet]
    public async Task<IActionResult> ListTemplates(Guid projectId)
    {
        var user = GetCurrentUser(HttpContext);
        if (user is null)
            return Unauthorized(new { error = "Unauthorized" });

        var project = await _projectRepository.GetByIdAsync(projectId, user.Id);
        if (project is null)
        {
            _logger.LogWarning(
                "User {UserId} attempted to list templates for project {ProjectId} — not found or unauthorized",
                user.Id, projectId);
            return NotFound(new { error = "Project not found" });
        }

        var projectTemplates = await _projectTemplateRepository.GetAllByProjectAsync(projectId);

        return Ok(new
        {
            project_templates = projectTemplates.Select(ToListResponse)
        });
    }

    // GET /api/projects/{projectId}/templates/{id}
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetTemplate(Guid projectId, Guid id)
    {
        var user = GetCurrentUser(HttpContext);
        if (user is null)
            return Unauthorized(new { error = "Unauthorized" });

        var project = await _projectRepository.GetByIdAsync(projectId, user.Id);
        if (project is null)
        {
            _logger.LogWarning(
                "User {UserId} attempted to get project template {TemplateId} for project {ProjectId} — not found or unauthorized",
                user.Id, id, projectId);
            return NotFound(new { error = "Project not found" });
        }

        var projectTemplate = await _projectTemplateRepository.GetByIdAsync(id, projectId);
        if (projectTemplate is null)
            return NotFound(new { error = "Project template not found" });

        var lastJob = await _projectTemplateRepository.GetLastJobAsync(id);

        return Ok(ToDetailResponse(projectTemplate, lastJob));
    }

    // DELETE /api/projects/{projectId}/templates/{id}
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> RemoveTemplate(Guid projectId, Guid id)
    {
        var user = GetCurrentUser(HttpContext);
        if (user is null)
            return Unauthorized(new { error = "Unauthorized" });

        var project = await _projectRepository.GetByIdAsync(projectId, user.Id);
        if (project is null)
        {
            _logger.LogWarning(
                "User {UserId} attempted to delete project template {TemplateId} for project {ProjectId} — not found or unauthorized",
                user.Id, id, projectId);
            return NotFound(new { error = "Project not found" });
        }

        var deleted = await _projectTemplateRepository.DeleteAsync(id, projectId);
        if (!deleted)
            return NotFound(new { error = "Project template not found" });

        _logger.LogInformation(
            "ProjectTemplate {Id} deleted from project {ProjectId} by user {UserId}",
            id, projectId, user.Id);

        return Ok(new { message = "Template removed from project" });
    }

    // GET /api/projects/{projectId}/templates/{id}/last-job
    [HttpGet("{id:guid}/last-job")]
    public async Task<IActionResult> GetLastJob(Guid projectId, Guid id)
    {
        var user = GetCurrentUser(HttpContext);
        if (user is null)
            return Unauthorized(new { error = "Unauthorized" });

        var project = await _projectRepository.GetByIdAsync(projectId, user.Id);
        if (project is null)
        {
            _logger.LogWarning(
                "User {UserId} attempted to get last job for project template {TemplateId} in project {ProjectId} — not found or unauthorized",
                user.Id, id, projectId);
            return NotFound(new { error = "Project not found" });
        }

        var projectTemplate = await _projectTemplateRepository.GetByIdAsync(id, projectId);
        if (projectTemplate is null)
            return NotFound(new { error = "Project template not found" });

        var lastJob = await _projectTemplateRepository.GetLastJobAsync(id);

        // Always 200 — null job means no renders yet, which is a valid state
        return Ok(new { job = lastJob is null ? null : (object)JobToResponse(lastJob) });
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    private static User? GetCurrentUser(HttpContext context)
        => context.Items["User"] as User;

    /// <summary>
    /// Parses template.variables JSONB and maps each variable's default value
    /// into the modifications format the generation pipeline expects.
    ///
    /// Mapping rules:
    ///   text       → { "name": x, "text": default }
    ///   color      → { "name": x, "color": default }
    ///   image_url  → { "name": x, "image_url": default }
    ///   boolean    → { "name": x, "visible": default }
    /// </summary>
    private static string BuildDefaultModifications(string? variablesJson)
    {
        if (string.IsNullOrWhiteSpace(variablesJson))
            return "[]";

        try
        {
            var variables = JsonSerializer.Deserialize<JsonElement[]>(variablesJson);
            if (variables is null || variables.Length == 0)
                return "[]";

            var modifications = new List<Dictionary<string, object?>>();

            foreach (var v in variables)
            {
                if (!v.TryGetProperty("name", out var nameProp)) continue;
                if (!v.TryGetProperty("type", out var typeProp)) continue;

                var name = nameProp.GetString();
                var type = typeProp.GetString();

                if (string.IsNullOrEmpty(name) || string.IsNullOrEmpty(type)) continue;

                var mod = new Dictionary<string, object?> { ["name"] = name };

                // Only map the default if the property exists; skip if missing
                if (!v.TryGetProperty("default", out var defaultProp))
                {
                    mod[MapTypeToKey(type)] = null;
                }
                else
                {
                    mod[MapTypeToKey(type)] = defaultProp.ValueKind switch
                    {
                        JsonValueKind.True    => (object)true,
                        JsonValueKind.False   => false,
                        JsonValueKind.Number  => defaultProp.GetDouble(),
                        JsonValueKind.Null    => null,
                        _                     => defaultProp.GetString()
                    };
                }

                modifications.Add(mod);
            }

            return JsonSerializer.Serialize(modifications);
        }
        catch
        {
            return "[]";
        }
    }

    private static string MapTypeToKey(string type) => type switch
    {
        "color"     => "color",
        "image_url" => "image_url",
        "boolean"   => "visible",
        _           => "text"   // "text" and any unknown type fall back to text
    };

    /// <summary>Response shape for GET list — no variables, lighter payload.</summary>
    private static object ToListResponse(ProjectTemplate pt) => new
    {
        id = pt.Id,
        name = pt.Name,
        default_modifications = pt.DefaultModifications,
        template = new
        {
            id = pt.TemplateId,
            name = pt.TemplateName,
            slug = pt.TemplateSlug,
            thumbnail_url = pt.TemplateThumbnailUrl,
            sizes = pt.TemplateSizes
        },
        created_at = pt.CreatedAt
    };

    /// <summary>Response shape for GET single and POST — includes variables + last_job.</summary>
    private static object ToDetailResponse(ProjectTemplate pt, ImageJob? lastJob) => new
    {
        id = pt.Id,
        name = pt.Name,
        default_modifications = pt.DefaultModifications,
        template = new
        {
            id = pt.TemplateId,
            name = pt.TemplateName,
            slug = pt.TemplateSlug,
            description = pt.TemplateDescription,
            thumbnail_url = pt.TemplateThumbnailUrl,
            variables = pt.TemplateVariables,
            sizes = pt.TemplateSizes
        },
        last_job = lastJob is null ? null : (object)JobToResponse(lastJob),
        created_at = pt.CreatedAt
    };

    /// <summary>Full job response shape — used by both last_job embeds and the dedicated last-job endpoint.</summary>
    private static object JobToResponse(ImageJob job) => new
    {
        id = job.Id,
        modifications = job.Modifications,
        width = job.Width,
        height = job.Height,
        output_type = job.OutputType,
        status = job.Status,
        image_url = job.ImageUrl,
        error_message = job.ErrorMessage,
        created_at = job.CreatedAt,
        updated_at = job.UpdatedAt
    };
}

public record AddProjectTemplateRequest(Guid TemplateId, string Name);
