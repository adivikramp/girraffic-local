using Dapper;
using Girraffic.Api.Models.Auth;
using System.Data;

namespace Girraffic.Api.Data.Repositories;

public class MagicLinkRepository : IMagicLinkRepository
{
    private readonly IDbConnectionFactory _dbConnectionFactory;

    public MagicLinkRepository(IDbConnectionFactory dbConnectionFactory)
    {
        _dbConnectionFactory = dbConnectionFactory;
        DefaultTypeMap.MatchNamesWithUnderscores = true;
    }

    public async Task CreateAsync(Guid userId, string tokenHash, DateTime expiresAt, string purpose = "magic_link")
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        await connection.ExecuteAsync(
            "INSERT INTO magic_links (user_id, token_hash, expires_at, purpose) VALUES (@UserId, @TokenHash, @ExpiresAt, @Purpose)",
            new { UserId = userId, TokenHash = tokenHash, ExpiresAt = expiresAt, Purpose = purpose });
    }

    public async Task<MagicLink?> GetByHashAsync(string tokenHash)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleOrDefaultAsync<MagicLink>(
            "SELECT id, user_id, token_hash, purpose, expires_at, used_at, created_at FROM magic_links WHERE token_hash = @TokenHash",
            new { TokenHash = tokenHash });
    }

    public async Task<MagicLink?> GetByHashAndPurposeAsync(string tokenHash, string purpose)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        return await connection.QuerySingleOrDefaultAsync<MagicLink>(
            "SELECT id, user_id, token_hash, purpose, expires_at, used_at, created_at FROM magic_links WHERE token_hash = @TokenHash AND purpose = @Purpose",
            new { TokenHash = tokenHash, Purpose = purpose });
    }

    public async Task MarkAsUsedAsync(Guid id, DateTime usedAt)
    {
        using var connection = _dbConnectionFactory.CreateConnection();
        await connection.ExecuteAsync(
            "UPDATE magic_links SET used_at = @UsedAt WHERE id = @Id",
            new { UsedAt = usedAt, Id = id });
    }
}
