using Girraffic.Api.Models.Templates;

namespace Girraffic.Api.Data.Repositories;

public interface ITemplateRepository
{
    Task<(IEnumerable<Template> Templates, int Total)> GetPagedAsync(
        int page, int limit, string? search, string? tag);

    Task<Template?> GetBySlugAsync(string slug);

    /// <summary>
    /// Fetches a template by UUID for ownership/validation checks.
    /// Does NOT include s3_key — safe to use in controller context.
    /// </summary>
    Task<Template?> GetByIdAsync(Guid id);

    /// <summary>
    /// Fetches a template including s3_key for internal job dispatch.
    /// Accepts either a UUID string or a slug.
    /// Only call this from the generation pipeline — never expose s3_key in responses.
    /// </summary>
    Task<Template?> GetForGenerationAsync(string idOrSlug);
}
