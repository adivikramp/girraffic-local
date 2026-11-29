using Girraffic.Api.Models.Images;
using Girraffic.Api.Models.ProjectTemplates;

namespace Girraffic.Api.Data.Repositories;

public interface IProjectTemplateRepository
{
    Task<ProjectTemplate?> GetByIdAsync(Guid projectTemplateId, Guid projectId);

    Task<IEnumerable<ProjectTemplate>> GetAllByProjectAsync(Guid projectId);

    Task<Guid> CreateAsync(
        Guid projectId,
        Guid templateId,
        string name,
        string defaultModificationsJson);

    Task<bool> DeleteAsync(Guid projectTemplateId, Guid projectId);

    Task<ImageJob?> GetLastJobAsync(Guid projectTemplateId);
}
