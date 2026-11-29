namespace Girraffic.Api.Data.Repositories;

public interface IUserPasswordRepository
{
    Task<string?> GetPasswordHashByUserIdAsync(Guid userId);
    Task CreateAsync(Guid userId, string passwordHash);
    Task UpdateAsync(Guid userId, string passwordHash);
}
