using Girraffic.Api.Models.Auth;

namespace Girraffic.Api.Data.Repositories;

public interface IMagicLinkRepository
{
    Task CreateAsync(Guid userId, string tokenHash, DateTime expiresAt, string purpose = "magic_link");
    Task<MagicLink?> GetByHashAsync(string tokenHash);
    Task<MagicLink?> GetByHashAndPurposeAsync(string tokenHash, string purpose);
    Task MarkAsUsedAsync(Guid id, DateTime usedAt);
}
