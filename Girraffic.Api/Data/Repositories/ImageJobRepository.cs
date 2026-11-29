using Dapper;
using Girraffic.Api.Models.Images;

namespace Girraffic.Api.Data.Repositories;

public class ImageJobRepository : IImageJobRepository
{
    private readonly IDbConnectionFactory _dbConnectionFactory;

    public ImageJobRepository(IDbConnectionFactory dbConnectionFactory)
    {
        _dbConnectionFactory = dbConnectionFactory;
        DefaultTypeMap.MatchNamesWithUnderscores = true;
    }

    public async Task<Guid> CreateAsync(
        Guid projectId, Guid userId, Guid projectTemplateId,
        string modificationsJson, int width, int height, string outputType)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleAsync<Guid>(
            """
            INSERT INTO image_jobs
                (project_id, user_id, project_template_id, modifications, width, height, output_type, status)
            VALUES
                (@ProjectId, @UserId, @ProjectTemplateId, @Modifications::jsonb, @Width, @Height, @OutputType, 'queued')
            RETURNING id
            """,
            new
            {
                ProjectId = projectId,
                UserId = userId,
                ProjectTemplateId = projectTemplateId,
                Modifications = modificationsJson,
                Width = width,
                Height = height,
                OutputType = outputType
            });
    }

    public async Task SetBullmqJobIdAsync(Guid jobId, string bullmqJobId)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        await connection.ExecuteAsync(
            "UPDATE image_jobs SET bullmq_job_id = @BullmqJobId WHERE id = @JobId",
            new { BullmqJobId = bullmqJobId, JobId = jobId });
    }

    public async Task SetStatusAsync(
        Guid jobId, string status,
        string? imageUrl = null, string? errorMessage = null)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        await connection.ExecuteAsync(
            """
            UPDATE image_jobs
            SET status        = @Status,
                image_url     = COALESCE(@ImageUrl, image_url),
                error_message = COALESCE(@ErrorMessage, error_message),
                updated_at    = NOW()
            WHERE id = @JobId
            """,
            new { Status = status, ImageUrl = imageUrl, ErrorMessage = errorMessage, JobId = jobId });
    }

    public async Task<ImageJob?> GetByIdAsync(Guid jobId, Guid userId)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleOrDefaultAsync<ImageJob>(
            """
            SELECT id, project_id, user_id, project_template_id, modifications, width, height,
                   output_type, status, image_url, bullmq_job_id, error_message,
                   created_at, updated_at
            FROM image_jobs
            WHERE id = @JobId
              AND user_id = @UserId
            """,
            new { JobId = jobId, UserId = userId });
    }

    public async Task<(IEnumerable<ImageJob> Jobs, int Total)> GetPagedAsync(
        Guid userId, Guid? projectId, int page, int limit, string? statusFilter)
    {
        var conditions = new List<string> { "user_id = @UserId" };
        var parameters = new DynamicParameters();
        parameters.Add("UserId", userId);

        if (projectId.HasValue)
        {
            conditions.Add("project_id = @ProjectId");
            parameters.Add("ProjectId", projectId.Value);
        }

        if (!string.IsNullOrWhiteSpace(statusFilter))
        {
            conditions.Add("status = @Status");
            parameters.Add("Status", statusFilter.Trim().ToLowerInvariant());
        }

        var where = "WHERE " + string.Join(" AND ", conditions);
        var offset = (page - 1) * limit;
        parameters.Add("Limit", limit);
        parameters.Add("Offset", offset);

        var dataSql = $"""
            SELECT id, project_id, user_id, project_template_id, modifications, width, height,
                   output_type, status, image_url, bullmq_job_id, error_message,
                   created_at, updated_at
            FROM image_jobs
            {where}
            ORDER BY created_at DESC
            LIMIT @Limit OFFSET @Offset
            """;

        var countSql = $"SELECT COUNT(*) FROM image_jobs {where}";

        using var connection = _dbConnectionFactory.CreateConnection();
        var jobs = await connection.QueryAsync<ImageJob>(dataSql, parameters);
        var total = await connection.ExecuteScalarAsync<int>(countSql, parameters);

        return (jobs, total);
    }

    public async Task InsertApiLogAsync(
        Guid projectId, Guid userId, Guid imageJobId,
        string endpoint, string method, int statusCode, long responseTimeMs)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        await connection.ExecuteAsync(
            """
            INSERT INTO api_logs
                (project_id, user_id, image_job_id, endpoint, method, status_code, response_time_ms)
            VALUES
                (@ProjectId, @UserId, @ImageJobId, @Endpoint, @Method, @StatusCode, @ResponseTimeMs)
            """,
            new
            {
                ProjectId = projectId,
                UserId = userId,
                ImageJobId = imageJobId,
                Endpoint = endpoint,
                Method = method,
                StatusCode = statusCode,
                ResponseTimeMs = responseTimeMs
            });
    }
}
