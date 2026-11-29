using Dapper;
using Girraffic.Api.Models.Templates;

namespace Girraffic.Api.Data.Repositories;

public class TemplateRepository : ITemplateRepository
{
    private readonly IDbConnectionFactory _dbConnectionFactory;

    public TemplateRepository(IDbConnectionFactory dbConnectionFactory)
    {
        _dbConnectionFactory = dbConnectionFactory;
        DefaultTypeMap.MatchNamesWithUnderscores = true;
    }

    public async Task<(IEnumerable<Template> Templates, int Total)> GetPagedAsync(
        int page, int limit, string? search, string? tag)
    {
        // Build WHERE clauses dynamically — always start with the two base conditions
        var conditions = new List<string>
        {
            "is_active = TRUE",
            "user_id IS NULL"
        };

        var parameters = new DynamicParameters();

        if (!string.IsNullOrWhiteSpace(search))
        {
            conditions.Add("(name ILIKE @Search OR tags @> ARRAY[@SearchTag]::text[])");
            parameters.Add("Search", $"%{search.Trim()}%");
            parameters.Add("SearchTag", search.Trim().ToLowerInvariant());
        }

        if (!string.IsNullOrWhiteSpace(tag))
        {
            conditions.Add("tags @> ARRAY[@Tag]::text[]");
            parameters.Add("Tag", tag.Trim().ToLowerInvariant());
        }

        var where = "WHERE " + string.Join(" AND ", conditions);
        var offset = (page - 1) * limit;
        parameters.Add("Limit", limit);
        parameters.Add("Offset", offset);

        // Columns to SELECT — s3_key intentionally omitted
        const string columns = """
            id, name, slug, description, thumbnail_url,
            variables as variables_json, sizes as sizes_json, tags,
            user_id, is_active, created_at, updated_at
            """;

        var dataSql = $"""
            SELECT {columns}
            FROM templates
            {where}
            ORDER BY created_at DESC
            LIMIT @Limit OFFSET @Offset
            """;

        var countSql = $"SELECT COUNT(*) FROM templates {where}";

        using var connection = _dbConnectionFactory.CreateConnection();

        var templates = await connection.QueryAsync<Template>(dataSql, parameters);
        var total = await connection.ExecuteScalarAsync<int>(countSql, parameters);

        return (templates, total);
    }

    public async Task<Template?> GetBySlugAsync(string slug)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleOrDefaultAsync<Template>(
            """
            SELECT id, name, slug, description, thumbnail_url,
                   variables as variables_json, sizes as sizes_json, tags,
                   user_id, is_active, created_at, updated_at
            FROM templates
            WHERE slug = @Slug
              AND is_active = TRUE
            """,
            new { Slug = slug });
    }

    public async Task<Template?> GetByIdAsync(Guid id)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleOrDefaultAsync<Template>(
            """
            SELECT id, name, slug, description, thumbnail_url,
                   variables as variables_json, sizes as sizes_json, tags,
                   user_id, is_active, created_at, updated_at
            FROM templates
            WHERE id = @Id
              AND is_active = TRUE
            """,
            new { Id = id });
    }

    public async Task<Template?> GetForGenerationAsync(string idOrSlug)
    {
        using var connection = _dbConnectionFactory.CreateConnection();

        // Try UUID first
        if (Guid.TryParse(idOrSlug, out var id))
        {
            return await connection.QuerySingleOrDefaultAsync<Template>(
                """
                SELECT id, name, slug, description, thumbnail_url,
                       s3_key, variables as variables_json, sizes as sizes_json, tags,
                       user_id, is_active, created_at, updated_at
                FROM templates
                WHERE id = @Id
                  AND is_active = TRUE
                """,
                new { Id = id });
        }

        // Fall back to slug
        return await connection.QuerySingleOrDefaultAsync<Template>(
            """
            SELECT id, name, slug, description, thumbnail_url,
                   s3_key, variables as variables_json, sizes as sizes_json, tags,
                   user_id, is_active, created_at, updated_at
            FROM templates
            WHERE slug = @Slug
              AND is_active = TRUE
            """,
            new { Slug = idOrSlug });
    }
}
