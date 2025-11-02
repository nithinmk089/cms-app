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
    public class FAQRepository : DapperRepositoryBase, IFAQRepository
    {
        public FAQRepository(IConfiguration configuration) : base(configuration) { }

        public async Task<int> AddAsync(FAQ entity)
        {
            using var connection = CreateConnection();
            var parameters = new { p_Question = entity.Question, p_AnswerMarkdown = entity.AnswerMarkdown, p_Category = entity.Category };
            return await connection.ExecuteScalarAsync<int>("sp_FAQ_Create", parameters, commandType: CommandType.StoredProcedure);
        }

        public async Task<bool> UpdateAsync(FAQ entity)
        {
            using var connection = CreateConnection();
            var parameters = new { p_Id = entity.Id, p_Question = entity.Question, p_AnswerMarkdown = entity.AnswerMarkdown, p_Category = entity.Category };
            var rowsAffected = await connection.ExecuteAsync("sp_FAQ_Update", parameters, commandType: CommandType.StoredProcedure);
            return rowsAffected > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.ExecuteAsync("sp_FAQ_Delete", new { p_Id = id }, commandType: CommandType.StoredProcedure) > 0;
        }

        public async Task<PagedResult<FAQ>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            using var connection = CreateConnection();
            var parameters = new { p_PageNumber = pageNumber, p_PageSize = pageSize, p_SearchQuery = searchQuery };

            using var multi = await connection.QueryMultipleAsync("sp_FAQ_GetAll", parameters, commandType: CommandType.StoredProcedure);

            var totalCount = await multi.ReadSingleAsync<int>();
            var items = (await multi.ReadAsync<FAQ>()).ToList();

            return new PagedResult<FAQ>
            {
                Items = items,
                TotalCount = totalCount,
                PageNumber = pageNumber,
                PageSize = pageSize
            };
        }

        public async Task<FAQ> GetByIdAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.QuerySingleOrDefaultAsync<FAQ>("sp_FAQ_GetById", new { p_Id = id }, commandType: CommandType.StoredProcedure);
        }
        public async Task<IEnumerable<FAQ>> GetAllPublicAsync()
        {
            using var connection = CreateConnection();
            return await connection.QueryAsync<FAQ>("sp_FAQ_GetAll_Public",
                commandType: CommandType.StoredProcedure);
        }
    }
}