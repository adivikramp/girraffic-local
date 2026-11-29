using Girraffic.Api.Data.Repositories;
using Microsoft.AspNetCore.Mvc;

namespace Girraffic.Api.Controllers;

/// <summary>
/// Internal-only endpoint called by the TypeScript worker after a job completes.
/// Protected by a shared secret that must match the INTERNAL_SECRET env var.
/// </summary>
[ApiController]
[Route("api/internal/jobs")]
public class InternalJobsController : ControllerBase
{
    private readonly IImageJobRepository _imageJobRepository;
    private readonly IConfiguration _configuration;
    private readonly ILogger<InternalJobsController> _logger;

    public InternalJobsController(
        IImageJobRepository imageJobRepository,
        IConfiguration configuration,
        ILogger<InternalJobsController> logger)
    {
        _imageJobRepository = imageJobRepository;
        _configuration = configuration;
        _logger = logger;
    }

    // POST /api/internal/jobs/{jobId}/complete
    [HttpPost("{jobId:guid}/complete")]
    public async Task<IActionResult> Complete(Guid jobId, [FromBody] JobCompleteRequest request)
    {
        // ── Internal secret verification ──────────────────────────────────────
        var expected = _configuration["InternalSecret"]
            ?? Environment.GetEnvironmentVariable("INTERNAL_SECRET");

        if (string.IsNullOrEmpty(expected))
        {
            _logger.LogError("INTERNAL_SECRET is not configured — rejecting internal callback");
            return StatusCode(503, new { error = "Service misconfigured" });
        }

        if (!Request.Headers.TryGetValue("X-Internal-Secret", out var provided)
            || !string.Equals(provided, expected, StringComparison.Ordinal))
        {
            _logger.LogWarning(
                "Rejected internal callback for job {JobId} — invalid X-Internal-Secret", jobId);
            return Unauthorized(new { error = "Unauthorized" });
        }

        // ── Validate status value ─────────────────────────────────────────────
        if (request.Status is not ("completed" or "failed"))
            return BadRequest(new { error = "status must be 'completed' or 'failed'" });

        // ── Update the job row ────────────────────────────────────────────────
        await _imageJobRepository.SetStatusAsync(
            jobId,
            request.Status,
            imageUrl: request.ImageUrl,
            errorMessage: request.ErrorMessage);

        if (request.Status == "completed")
            _logger.LogInformation(
                "Job {JobId} completed via HTTP callback — imageUrl: {ImageUrl}",
                jobId, request.ImageUrl);
        else
            _logger.LogWarning(
                "Job {JobId} failed via HTTP callback — error: {ErrorMessage}",
                jobId, request.ErrorMessage);

        return Ok(new { message = "Job updated" });
    }
}

public record JobCompleteRequest(
    string Status,
    string? ImageUrl,
    string? ErrorMessage);
