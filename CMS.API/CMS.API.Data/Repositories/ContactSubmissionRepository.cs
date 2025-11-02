using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using Dapper;
using Microsoft.Extensions.Configuration;
using System.Data;
using System.Linq;
using System.Threading.Tasks;

namespace CMS.API.Data.Repositories
{
    public class ContactSubmissionRepository : DapperRepositoryBase, IContactSubmissionRepository
    {
        public ContactSubmissionRepository(IConfiguration configuration) : base(configuration) { }

        public async Task<int> AddAsync(ContactSubmission entity)
        {
            using var connection = CreateConnection();
            var parameters = new
            {
                p_Name = entity.Name,
                p_Email = entity.Email,
                p_Subject = entity.Subject,
                p_Message = entity.Message
            };
            return await connection.ExecuteScalarAsync<int>("sp_ContactSubmission_Create", parameters, commandType: CommandType.StoredProcedure);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.ExecuteAsync("sp_ContactSubmission_Delete", new { p_Id = id }, commandType: CommandType.StoredProcedure) > 0;
        }

        public async Task<ContactSubmission> GetByIdAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.QuerySingleOrDefaultAsync<ContactSubmission>("sp_ContactSubmission_GetById", new { p_Id = id }, commandType: CommandType.StoredProcedure);
        }

        public Task<bool> UpdateAsync(ContactSubmission entity) => throw new System.NotImplementedException("Use MarkAsReadAsync for updates.");

        public async Task<PagedResult<ContactSubmission>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            using var connection = CreateConnection();
            var parameters = new { p_PageNumber = pageNumber, p_PageSize = pageSize, p_SearchQuery = searchQuery };
            using var multi = await connection.QueryMultipleAsync("sp_ContactSubmission_GetAll", parameters, commandType: CommandType.StoredProcedure);

            var totalCount = await multi.ReadSingleAsync<int>();
            var items = (await multi.ReadAsync<ContactSubmission>()).ToList();

            return new PagedResult<ContactSubmission>
            {
                Items = items,
                TotalCount = totalCount,
                PageNumber = pageNumber,
                PageSize = pageSize
            };
        }

        public async Task<bool> MarkAsReadAsync(int id)
        {
            using var connection = CreateConnection();
            var rowsAffected = await connection.ExecuteAsync("sp_ContactSubmission_MarkAsRead", new { p_Id = id }, commandType: CommandType.StoredProcedure);
            return rowsAffected > 0;
        }

        public async Task<int> GetUnreadCountAsync()
        {
            using var connection = CreateConnection();
            return await connection.ExecuteScalarAsync<int>("sp_ContactSubmission_GetUnreadCount", commandType: CommandType.StoredProcedure);
        }
    }
}