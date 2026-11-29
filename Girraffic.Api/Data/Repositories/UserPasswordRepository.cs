using Dapper;
using System.Data;

namespace Girraffic.Api.Data.Repositories;

public class UserPasswordRepository : IUserPasswordRepository
{
    private readonly IDbConnectionFactory _dbConnectionFactory;

    public UserPasswordRepository(IDbConnectionFactory dbConnectionFactory)
    {
        _dbConnectionFactory = dbConnectionFactory;
        DefaultTypeMap.MatchNamesWithUnderscores = true;
    }

    public async Task<string?> GetPasswordHashByUserIdAsync(Guid userId)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleOrDefaultAsync<string>(
            "SELECT password_hash FROM user_passwords WHERE user_id = @UserId",
            new { UserId = userId });
    }

    public async Task CreateAsync(Guid userId, string passwordHash)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        await connection.ExecuteAsync(
            "INSERT INTO user_passwords (user_id, password_hash) VALUES (@UserId, @PasswordHash)",
            new { UserId = userId, PasswordHash = passwordHash });
    }

    public async Task UpdateAsync(Guid userId, string passwordHash)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        await connection.ExecuteAsync(
            "UPDATE user_passwords SET password_hash = @PasswordHash, updated_at = NOW() WHERE user_id = @UserId",
            new { PasswordHash = passwordHash, UserId = userId });
    }
}
