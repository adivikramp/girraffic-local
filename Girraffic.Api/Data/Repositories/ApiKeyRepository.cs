using Dapper;
using Girraffic.Api.Models.Auth;
using System.Security.Cryptography;
using System.Text;

namespace Girraffic.Api.Data.Repositories;

/// <summary>
/// Resolves a caller's identity from a raw API key (Bearer token).
/// Hashes the raw key with SHA-256 and looks it up in the api_keys table,
/// joining back to users so the controller receives a fully populated User.
/// </summary>
public interface IApiKeyRepository
{
    Task<(User? User, Guid? ProjectId)> GetUserByApiKeyAsync(string rawKey);
}

public class ApiKeyRepository : IApiKeyRepository
{
    private readonly IDbConnectionFactory _dbConnectionFactory;

    public ApiKeyRepository(IDbConnectionFactory dbConnectionFactory)
    {
        _dbConnectionFactory = dbConnectionFactory;
        DefaultTypeMap.MatchNamesWithUnderscores = true;
    }

    public async Task<(User? User, Guid? ProjectId)> GetUserByApiKeyAsync(string rawKey)
    {
        var hashHex = HashKey(rawKey);

        using var connection = _dbConnectionFactory.CreateConnection();

        var row = await connection.QuerySingleOrDefaultAsync(
            """
            SELECT u.id, u.email, u.name, u.has_password, u.created_at, u.updated_at,
                   p.id AS project_id
            FROM api_keys ak
            INNER JOIN projects p ON p.id = ak.project_id
            INNER JOIN users u ON u.id = p.user_id
            WHERE ak.key_hash = @KeyHash
            """,
            new { KeyHash = hashHex });

        if (row is null)
            return (null, null);

        // Update last_used_at asynchronously — fire and don't await errors
        _ = connection.ExecuteAsync(
            "UPDATE api_keys SET last_used_at = NOW() WHERE key_hash = @KeyHash",
            new { KeyHash = hashHex });

        var user = new User
        {
            Id = row.id,
            Email = row.email,
            Name = row.name,
            HasPassword = row.has_password,
            CreatedAt = row.created_at,
            UpdatedAt = row.updated_at
        };

        return (user, (Guid?)row.project_id);
    }

    private static string HashKey(string rawKey)
    {
        var hashBytes = SHA256.HashData(Encoding.UTF8.GetBytes(rawKey));
        return Convert.ToHexString(hashBytes).ToLowerInvariant();
    }
}
