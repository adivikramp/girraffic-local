using Dapper;
using Girraffic.Api.Models.Auth;
using System.Data;

namespace Girraffic.Api.Data.Repositories;

public class SessionRepository : ISessionRepository
{
    private readonly IDbConnectionFactory _dbConnectionFactory;

    public SessionRepository(IDbConnectionFactory dbConnectionFactory)
    {
        _dbConnectionFactory = dbConnectionFactory;
        DefaultTypeMap.MatchNamesWithUnderscores = true;
    }

    public async Task CreateAsync(Guid userId, string sessionTokenHash, DateTime expiresAt)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        await connection.ExecuteAsync(
            "INSERT INTO sessions (user_id, session_token_hash, expires_at) VALUES (@UserId, @SessionTokenHash, @ExpiresAt)",
            new { UserId = userId, SessionTokenHash = sessionTokenHash, ExpiresAt = expiresAt });
    }

    public async Task DeleteByHashAsync(string sessionTokenHash)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        await connection.ExecuteAsync(
            "DELETE FROM sessions WHERE session_token_hash = @SessionTokenHash",
            new { SessionTokenHash = sessionTokenHash });
    }

    public async Task<User?> GetUserBySessionHashAsync(string sessionTokenHash)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleOrDefaultAsync<User>(
            @"SELECT u.id, u.email, u.name, u.has_password, u.created_at, u.updated_at 
              FROM sessions s 
              INNER JOIN users u ON s.user_id = u.id 
              WHERE s.session_token_hash = @SessionTokenHash AND s.expires_at > @Now",
            new { SessionTokenHash = sessionTokenHash, Now = DateTime.UtcNow });
    }
}
