using Dapper;
using Girraffic.Api.Models.Projects;

namespace Girraffic.Api.Data.Repositories;

public class ProjectRepository : IProjectRepository
{
    private readonly IDbConnectionFactory _dbConnectionFactory;

    public ProjectRepository(IDbConnectionFactory dbConnectionFactory)
    {
        _dbConnectionFactory = dbConnectionFactory;
        DefaultTypeMap.MatchNamesWithUnderscores = true;
    }

    public async Task<Project?> GetByIdAsync(Guid projectId, Guid userId)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleOrDefaultAsync<Project>(
            """
            SELECT p.id, p.user_id, p.name, p.description, p.created_at, p.updated_at,
                   ak.key_preview
            FROM projects p
            LEFT JOIN api_keys ak ON ak.project_id = p.id
            WHERE p.id = @ProjectId
              AND p.user_id = @UserId
            """,
            new { ProjectId = projectId, UserId = userId });
    }

    public async Task<IEnumerable<Project>> GetAllByUserAsync(Guid userId)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QueryAsync<Project>(
            """
            SELECT p.id, p.user_id, p.name, p.description, p.created_at, p.updated_at,
                   ak.key_preview
            FROM projects p
            LEFT JOIN api_keys ak ON ak.project_id = p.id
            WHERE p.user_id = @UserId
            ORDER BY p.created_at DESC
            """,
            new { UserId = userId });
    }

    public async Task<Guid> CreateAsync(Guid userId, string name, string? description)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleAsync<Guid>(
            """
            INSERT INTO projects (user_id, name, description)
            VALUES (@UserId, @Name, @Description)
            RETURNING id
            """,
            new { UserId = userId, Name = name, Description = description });
    }

    public async Task<bool> DeleteAsync(Guid projectId, Guid userId)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        var rows = await connection.ExecuteAsync(
            "DELETE FROM projects WHERE id = @ProjectId AND user_id = @UserId",
            new { ProjectId = projectId, UserId = userId });
        return rows > 0;
    }

    public async Task CreateApiKeyAsync(Guid projectId, string keyHash, string keyPreview, string signingSecret)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        await connection.ExecuteAsync(
            """
            INSERT INTO api_keys (project_id, key_hash, key_preview, signing_secret)
            VALUES (@ProjectId, @KeyHash, @KeyPreview, @SigningSecret)
            """,
            new { ProjectId = projectId, KeyHash = keyHash, KeyPreview = keyPreview, SigningSecret = signingSecret });
    }

    public async Task UpdateApiKeyAsync(Guid projectId, string keyHash, string keyPreview, string signingSecret)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        await connection.ExecuteAsync(
            """
            UPDATE api_keys
            SET key_hash = @KeyHash,
                key_preview = @KeyPreview,
                signing_secret = @SigningSecret,
                created_at = NOW()
            WHERE project_id = @ProjectId
            """,
            new { ProjectId = projectId, KeyHash = keyHash, KeyPreview = keyPreview, SigningSecret = signingSecret });
    }
}
