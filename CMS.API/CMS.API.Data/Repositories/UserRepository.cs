using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using Dapper;
using Microsoft.Extensions.Configuration;
using System.Collections.Generic;
using System.Data;
using System.Threading.Tasks;

namespace CMS.API.Data.Repositories
{
    public class UserRepository : DapperRepositoryBase, IUserRepository
    {
        public UserRepository(IConfiguration configuration) : base(configuration) { }

        public async Task<int> AddAsync(User entity)
        {
            using var connection = CreateConnection();
            return await connection.ExecuteScalarAsync<int>("sp_User_Create",
                new { p_Username = entity.Username, p_PasswordHash = entity.PasswordHash, p_Role = entity.Role },
                commandType: CommandType.StoredProcedure);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            try
            {
                using var connection = CreateConnection();
                return await connection.ExecuteAsync("sp_User_Delete", new { p_Id = id }, commandType: CommandType.StoredProcedure) > 0;
            }
            catch (MySql.Data.MySqlClient.MySqlException ex) when (ex.SqlState == "45000")
            {
                return false;
            }
        }

        public async Task<PagedResult<User>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            using var connection = CreateConnection();
            var parameters = new { p_PageNumber = pageNumber, p_PageSize = pageSize, p_SearchQuery = searchQuery };
            using var multi = await connection.QueryMultipleAsync("sp_User_GetAll", parameters, commandType: CommandType.StoredProcedure);
            var totalCount = await multi.ReadSingleAsync<int>();
            var items = (await multi.ReadAsync<User>()).ToList();
            return new PagedResult<User> { Items = items, TotalCount = totalCount, PageNumber = pageNumber, PageSize = pageSize };
        }

        public async Task<User> GetByIdAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.QuerySingleOrDefaultAsync<User>("sp_User_GetById", new { p_Id = id }, commandType: CommandType.StoredProcedure);
        }

        public async Task<User> GetByUsernameAsync(string username)
        {
            using var connection = CreateConnection();
            return await connection.QuerySingleOrDefaultAsync<User>("sp_User_GetByUsername", new { p_Username = username }, commandType: CommandType.StoredProcedure);
        }

        public async Task<bool> UpdateAsync(User entity)
        {
            using var connection = CreateConnection();

            if (string.IsNullOrEmpty(entity.PasswordHash))
            {
                return await connection.ExecuteAsync("sp_User_Update",
                    new
                    {
                        p_Id = entity.Id,
                        p_Username = entity.Username,
                        p_Role = entity.Role
                    },
                    commandType: CommandType.StoredProcedure) > 0;
            }
            else
            {
                return await connection.ExecuteAsync("sp_User_UpdatePasswordHash",
                    new { p_Id = entity.Id, p_PasswordHash = entity.PasswordHash },
                    commandType: CommandType.StoredProcedure) > 0;
            }
        }
    }
}