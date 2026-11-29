using Girraffic.Api.Models.Auth;

namespace Girraffic.Api.Data.Repositories;

public interface ISessionRepository
{
    Task CreateAsync(Guid userId, string sessionTokenHash, DateTime expiresAt);
    Task DeleteByHashAsync(string sessionTokenHash);
    Task<User?> GetUserBySessionHashAsync(string sessionTokenHash);
}
