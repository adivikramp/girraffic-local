using Dapper;
using Girraffic.Api.Models.Images;
using Girraffic.Api.Models.ProjectTemplates;

namespace Girraffic.Api.Data.Repositories;

public class ProjectTemplateRepository : IProjectTemplateRepository
{
    private readonly IDbConnectionFactory _dbConnectionFactory;

    // SQL columns for the project_templates + templates JOIN — s3_key intentionally excluded
    private const string JoinedColumns = """
        pt.id,
        pt.project_id,
        pt.template_id,
        pt.name,
        pt.default_modifications  AS default_modifications_json,
        pt.created_at,
        pt.updated_at,
        t.name                    AS template_name,
        t.slug                    AS template_slug,
        t.description             AS template_description,
        t.thumbnail_url           AS template_thumbnail_url,
        t.variables               AS template_variables_json,
        t.sizes                   AS template_sizes_json
        """;

    public ProjectTemplateRepository(IDbConnectionFactory dbConnectionFactory)
    {
        _dbConnectionFactory = dbConnectionFactory;
        DefaultTypeMap.MatchNamesWithUnderscores = true;
    }

    public async Task<ProjectTemplate?> GetByIdAsync(Guid projectTemplateId, Guid projectId)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleOrDefaultAsync<ProjectTemplate>(
            $"""
            SELECT {JoinedColumns}
            FROM project_templates pt
            JOIN templates t ON t.id = pt.template_id
            WHERE pt.id = @Id
              AND pt.project_id = @ProjectId
            """,
            new { Id = projectTemplateId, ProjectId = projectId });
    }

    public async Task<IEnumerable<ProjectTemplate>> GetAllByProjectAsync(Guid projectId)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QueryAsync<ProjectTemplate>(
            $"""
            SELECT {JoinedColumns}
            FROM project_templates pt
            JOIN templates t ON t.id = pt.template_id
            WHERE pt.project_id = @ProjectId
            ORDER BY pt.created_at DESC
            """,
            new { ProjectId = projectId });
    }

    public async Task<Guid> CreateAsync(
        Guid projectId,
        Guid templateId,
        string name,
        string defaultModificationsJson)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleAsync<Guid>(
            """
            INSERT INTO project_templates
                (project_id, template_id, name, default_modifications)
            VALUES
                (@ProjectId, @TemplateId, @Name, @DefaultModifications::jsonb)
            RETURNING id
            """,
            new
            {
                ProjectId = projectId,
                TemplateId = templateId,
                Name = name,
                DefaultModifications = defaultModificationsJson
            });
    }

    public async Task<bool> DeleteAsync(Guid projectTemplateId, Guid projectId)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        var rows = await connection.ExecuteAsync(
            """
            DELETE FROM project_templates
            WHERE id = @Id
              AND project_id = @ProjectId
            """,
            new { Id = projectTemplateId, ProjectId = projectId });
        return rows > 0;
    }

    public async Task<ImageJob?> GetLastJobAsync(Guid projectTemplateId)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleOrDefaultAsync<ImageJob>(
            """
            SELECT id, project_id, user_id, project_template_id,
                   modifications, width, height,
                   output_type, status, image_url, bullmq_job_id, error_message,
                   created_at, updated_at
            FROM image_jobs
            WHERE project_template_id = @ProjectTemplateId
            ORDER BY created_at DESC
            LIMIT 1
            """,
            new { ProjectTemplateId = projectTemplateId });
    }
}
