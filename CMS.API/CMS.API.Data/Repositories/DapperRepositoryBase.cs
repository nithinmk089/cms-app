using Microsoft.Extensions.Configuration;
using MySql.Data.MySqlClient;
using System.Data;

namespace CMS.API.Data.Repositories
{
    public abstract class DapperRepositoryBase
    {
        private readonly IConfiguration _configuration;
        protected readonly string _connectionString;

        public DapperRepositoryBase(IConfiguration configuration)
        {
            _configuration = configuration;
            _connectionString = _configuration.GetConnectionString("DefaultConnection");
        }

        public IDbConnection CreateConnection() => new MySqlConnection(_connectionString);
    }
}