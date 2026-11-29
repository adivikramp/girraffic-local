using Dapper;
using Girraffic.Api.Models.Auth;
using System.Data;

namespace Girraffic.Api.Data.Repositories;

public class UserRepository : IUserRepository
{
    private readonly IDbConnectionFactory _dbConnectionFactory;

    public UserRepository(IDbConnectionFactory dbConnectionFactory)
    {
        _dbConnectionFactory = dbConnectionFactory;
        DefaultTypeMap.MatchNamesWithUnderscores = true;
    }

    public async Task<User?> GetByIdAsync(Guid id)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleOrDefaultAsync<User>(
            "SELECT id, email, name, has_password, created_at, updated_at FROM users WHERE id = @Id",
            new { Id = id });
    }

    public async Task<User?> GetByEmailAsync(string email)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleOrDefaultAsync<User>(
            "SELECT id, email, name, has_password, created_at, updated_at FROM users WHERE email = @Email",
            new { Email = email });
    }

    public async Task<Guid> CreateAsync(string email)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleAsync<Guid>(
            "INSERT INTO users (email) VALUES (@Email) RETURNING id",
            new { Email = email });
    }

    public async Task UpdateHasPasswordAsync(Guid userId, bool hasPassword)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        await connection.ExecuteAsync(
            "UPDATE users SET has_password = @HasPassword, updated_at = NOW() WHERE id = @UserId",
            new { HasPassword = hasPassword, UserId = userId });
    }
}
