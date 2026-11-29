using Girraffic.Api.Models.Images;

namespace Girraffic.Api.Data.Repositories;

public interface IImageJobRepository
{
    Task<Guid> CreateAsync(
        Guid projectId, Guid userId, Guid projectTemplateId,
        string modificationsJson, int width, int height, string outputType);

    Task SetBullmqJobIdAsync(Guid jobId, string bullmqJobId);

    Task SetStatusAsync(Guid jobId, string status,
        string? imageUrl = null, string? errorMessage = null);

    Task<ImageJob?> GetByIdAsync(Guid jobId, Guid userId);

    Task<(IEnumerable<ImageJob> Jobs, int Total)> GetPagedAsync(
        Guid userId, Guid? projectId, int page, int limit, string? statusFilter);

    Task InsertApiLogAsync(
        Guid projectId, Guid userId, Guid imageJobId,
        string endpoint, string method, int statusCode, long responseTimeMs);
}
