using Girraffic.Api.Models.Projects;

namespace Girraffic.Api.Data.Repositories;

public interface IProjectRepository
{
    Task<Project?> GetByIdAsync(Guid projectId, Guid userId);
    Task<IEnumerable<Project>> GetAllByUserAsync(Guid userId);
    Task<Guid> CreateAsync(Guid userId, string name, string? description);
    Task<bool> DeleteAsync(Guid projectId, Guid userId);

    Task CreateApiKeyAsync(Guid projectId, string keyHash, string keyPreview, string signingSecret);
    Task UpdateApiKeyAsync(Guid projectId, string keyHash, string keyPreview, string signingSecret);
}
