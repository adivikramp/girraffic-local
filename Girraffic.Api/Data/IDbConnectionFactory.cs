using System.Data;

namespace Girraffic.Api.Data;

public interface IDbConnectionFactory
{
    IDbConnection CreateConnection();
}
