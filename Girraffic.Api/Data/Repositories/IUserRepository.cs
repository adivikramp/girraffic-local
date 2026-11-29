using Girraffic.Api.Models.Auth;

namespace Girraffic.Api.Data.Repositories;

public interface IUserRepository
{
    Task<User?> GetByIdAsync(Guid id);
    Task<User?> GetByEmailAsync(string email);
    Task<Guid> CreateAsync(string email);
    Task UpdateHasPasswordAsync(Guid userId, bool hasPassword);
}
