using Girraffic.Api.Data.Repositories;
using Girraffic.Api.Models.Auth;
using Girraffic.Api.Services;
using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;
using System.Text.Json;

namespace Girraffic.Api.Controllers;

[ApiController]
[Route("api/v1/images")]
public class ImagesController : ControllerBase
{
    private readonly ITemplateRepository _templateRepository;
    private readonly IImageJobRepository _imageJobRepository;
    private readonly IApiKeyRepository _apiKeyRepository;
    private readonly IJobService _jobService;
    private readonly IConfiguration _configuration;
    private readonly ILogger<ImagesController> _logger;

    public ImagesController(
        ITemplateRepository templateRepository,
        IImageJobRepository imageJobRepository,
        IApiKeyRepository apiKeyRepository,
        IJobService jobService,
        IConfiguration configuration,
        ILogger<ImagesController> logger)
    {
        _templateRepository = templateRepository;
        _imageJobRepository = imageJobRepository;
        _apiKeyRepository = apiKeyRepository;
        _jobService = jobService;
        _configuration = configuration;
        _logger = logger;
    }

    // ── POST /api/v1/images/generate ─────────────────────────────────────────

    [HttpPost("generate")]
    public async Task<IActionResult> Generate([FromBody] GenerateImageRequest request)
    {
        var sw = Stopwatch.StartNew();

        // 1. Resolve caller identity (session cookie OR Bearer API key)
        var (caller, projectId) = await ResolveCallerAsync(HttpContext, request.ProjectId);
        if (caller is null)
            return Unauthorized(new { error = "Unauthorized" });
        if (projectId == Guid.Empty)
            return BadRequest(new { error = "project_id is required when using session authentication" });

        // 2. Resolve template (UUID or slug)
        if (string.IsNullOrWhiteSpace(request.TemplateId))
            return BadRequest(new { error = "template_id is required" });

        var template = await _templateRepository.GetForGenerationAsync(request.TemplateId.Trim());
        if (template is null)
            return NotFound(new { error = "Template not found" });

        // 3. Validate requested size exists in template.sizes
        var outputType = string.IsNullOrWhiteSpace(request.OutputType) ? "png" : request.OutputType.Trim().ToLowerInvariant();
        if (outputType is not ("png" or "jpeg" or "pdf"))
            return BadRequest(new { error = "output_type must be png, jpeg, or pdf" });

        var sizeKey = $"{request.Width}x{request.Height}";
        if (template.Sizes is not null && template.Sizes.Length > 0)
        {
            if (!template.Sizes.Contains(sizeKey, StringComparer.OrdinalIgnoreCase))
                return BadRequest(new { error = $"Size {request.Width}x{request.Height} not supported by this template" });
        }

        // 4. Validate all required template variables are present in the request
        if (template.Variables is { Length: > 0 })
        {
            var providedNames = (request.Modifications ?? [])
                .Select(m => m.Name)
                .ToHashSet(StringComparer.OrdinalIgnoreCase);

            foreach (var required in template.Variables)
            {
                if (!providedNames.Contains(required))
                    return BadRequest(new { error = $"Missing required variable: {required}" });
            }
        }

        // 5. Insert image_jobs row (status = "queued")
        var modificationsJson = JsonSerializer.Serialize(request.Modifications ?? []);
        Guid jobId;
        try
        {
            jobId = await _imageJobRepository.CreateAsync(
                projectId, caller.Id, template.Id,
                modificationsJson, request.Width, request.Height, outputType);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to insert image_jobs row for user {UserId}", caller.Id);
            return StatusCode(500, new { error = "Failed to queue job, try again" });
        }

        // 6. Build and send worker payload
        var scheme = Request.Scheme;
        var host = Request.Host.ToUriComponent();
        var callbackUrl = $"{scheme}://{host}/api/internal/jobs/{jobId}/complete";

        // Railway internal network: override with internal URL if configured
        var internalApiBase = _configuration["InternalApiBaseUrl"];
        if (!string.IsNullOrEmpty(internalApiBase))
            callbackUrl = $"{internalApiBase}/api/internal/jobs/{jobId}/complete";

        var workerPayload = new
        {
            jobId = jobId.ToString(),
            templateS3Key = template.S3Key,
            modifications = request.Modifications ?? [],
            width = request.Width,
            height = request.Height,
            outputType,
            outputS3Key = $"renders/{caller.Id}/{jobId}.{outputType}",
            callbackUrl
        };

        string bullmqJobId;
        try
        {
            bullmqJobId = await _jobService.EnqueueImageJob(workerPayload);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Worker unreachable — failed to enqueue job {JobId}", jobId);

            // Mark the job as failed so the client knows immediately
            await _imageJobRepository.SetStatusAsync(jobId, "failed",
                errorMessage: "Worker unreachable at enqueue time");

            return StatusCode(500, new { error = "Failed to queue job, try again" });
        }

        // 7. Persist BullMQ job ID
        await _imageJobRepository.SetBullmqJobIdAsync(jobId, bullmqJobId);

        _logger.LogInformation(
            "Image job {JobId} queued (template: {TemplateId}, bullmqId: {BullmqId})",
            jobId, template.Id, bullmqJobId);

        // 8. Write api_logs (non-blocking — failure should not affect response)
        sw.Stop();
        _ = _imageJobRepository.InsertApiLogAsync(
            projectId, caller.Id, jobId,
            "/api/v1/images/generate", "POST", 202, sw.ElapsedMilliseconds);

        return StatusCode(202, new
        {
            job_id = jobId,
            status = "queued",
            polling_url = $"/api/v1/images/{jobId}"
        });
    }

    // ── GET /api/v1/images/{jobId} ───────────────────────────────────────────

    [HttpGet("{jobId:guid}")]
    public async Task<IActionResult> GetJob(Guid jobId)
    {
        var (caller, _) = await ResolveCallerAsync(HttpContext, null);
        if (caller is null)
            return Unauthorized(new { error = "Unauthorized" });

        var job = await _imageJobRepository.GetByIdAsync(jobId, caller.Id);
        if (job is null)
        {
            _logger.LogWarning(
                "User {UserId} attempted to access job {JobId} — not found or unauthorized",
                caller.Id, jobId);
            return NotFound(new { error = "Job not found" });
        }

        return Ok(JobToResponse(job));
    }

    // ── GET /api/v1/images ───────────────────────────────────────────────────

    [HttpGet]
    public async Task<IActionResult> ListJobs(
        [FromQuery] int page = 1,
        [FromQuery] int limit = 20,
        [FromQuery] string? status = null)
    {
        var (caller, projectId) = await ResolveCallerAsync(HttpContext, null);
        if (caller is null)
            return Unauthorized(new { error = "Unauthorized" });

        if (page < 1) page = 1;
        if (limit < 1 || limit > 50) limit = 20;

        // Filter by project when coming from API key auth
        Guid? filterProject = projectId == Guid.Empty ? null : projectId;

        var (jobs, total) = await _imageJobRepository.GetPagedAsync(
            caller.Id, filterProject, page, limit, status);

        return Ok(new
        {
            jobs = jobs.Select(JobToResponse),
            pagination = new
            {
                page,
                limit,
                total,
                has_more = (page * limit) < total
            }
        });
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    /// <summary>
    /// Resolves caller identity and project ID from either:
    ///  1. Session cookie — user already in HttpContext.Items["User"];
    ///     project_id must come from the request body.
    ///  2. Bearer API key — hashed → db lookup returns user + project_id.
    /// Returns (null, Guid.Empty) when neither method authenticates.
    /// </summary>
    private async Task<(User? Caller, Guid ProjectId)> ResolveCallerAsync(
        HttpContext context, Guid? requestProjectId)
    {
        // Session path
        if (context.Items["User"] is User sessionUser)
        {
            var pid = requestProjectId ?? Guid.Empty;
            return (sessionUser, pid);
        }

        // Bearer API key path
        var authHeader = context.Request.Headers.Authorization.FirstOrDefault();
        if (authHeader is not null && authHeader.StartsWith("Bearer ", StringComparison.OrdinalIgnoreCase))
        {
            var rawKey = authHeader["Bearer ".Length..].Trim();
            if (!string.IsNullOrEmpty(rawKey))
            {
                var (user, pid) = await _apiKeyRepository.GetUserByApiKeyAsync(rawKey);
                return (user, pid ?? Guid.Empty);
            }
        }

        return (null, Guid.Empty);
    }

    private static object JobToResponse(Models.Images.ImageJob job) => new
    {
        job_id = job.Id,
        status = job.Status,
        image_url = job.ImageUrl,
        output_type = job.OutputType,
        width = job.Width,
        height = job.Height,
        error_message = job.ErrorMessage,
        created_at = job.CreatedAt,
        updated_at = job.UpdatedAt
    };
}

// ── Request / response records ────────────────────────────────────────────────

public record GenerateImageRequest(
    string TemplateId,
    List<ModificationItem>? Modifications,
    int Width,
    int Height,
    string? OutputType,
    Guid? ProjectId);   // Required when using session cookie auth

public record ModificationItem(
    string Name,
    string? Text,
    string? Color,
    string? ImageUrl,
    bool? Visible);
