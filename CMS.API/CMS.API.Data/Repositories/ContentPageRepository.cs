using Dapper;
using Microsoft.Extensions.Configuration;
using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Threading.Tasks;

namespace CMS.API.Data.Repositories
{
    public class ContentPageRepository : DapperRepositoryBase, IContentPageRepository
    {
        public ContentPageRepository(IConfiguration configuration) : base(configuration) { }

        public async Task<int> AddAsync(ContentPage entity)
        {
            using var connection = CreateConnection();
            var parameters = new
            {
                p_PageName = entity.PageName,
                p_ContentMarkdown = entity.ContentMarkdown
            };
            return await connection.ExecuteScalarAsync<int>("sp_ContentPage_Create", parameters, commandType: CommandType.StoredProcedure);
        }

        public async Task<bool> UpdateAsync(ContentPage entity)
        {
            using var connection = CreateConnection();
            var parameters = new
            {
                p_Id = entity.Id,
                p_PageName = entity.PageName,
                p_ContentMarkdown = entity.ContentMarkdown
            };
            var rowsAffected = await connection.ExecuteAsync("sp_ContentPage_Update", parameters, commandType: CommandType.StoredProcedure);
            return rowsAffected > 0;
        }

        public async Task<PagedResult<ContentPage>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            using var connection = CreateConnection();
            var parameters = new { p_PageNumber = pageNumber, p_PageSize = pageSize, p_SearchQuery = searchQuery };
            using var multi = await connection.QueryMultipleAsync("sp_ContentPage_GetAll", parameters, commandType: CommandType.StoredProcedure);

            var totalCount = await multi.ReadSingleAsync<int>();
            var items = (await multi.ReadAsync<ContentPage>()).ToList();
            return new PagedResult<ContentPage> { Items = items, TotalCount = totalCount, PageNumber = pageNumber, PageSize = pageSize };
        }

        public async Task<bool> DeleteAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.ExecuteAsync("sp_ContentPage_Delete", new { p_Id = id }, commandType: CommandType.StoredProcedure) > 0;
        }

        public async Task<ContentPage> GetByIdAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.QuerySingleOrDefaultAsync<ContentPage>("sp_ContentPage_GetById", new { p_Id = id }, commandType: CommandType.StoredProcedure);
        }

        public async Task<ContentPage> GetByNameAsync(string pageName)
        {
            using var connection = CreateConnection();
            return await connection.QuerySingleOrDefaultAsync<ContentPage>(
                "sp_ContentPage_GetByName",
                new { p_PageName = pageName },
                commandType: CommandType.StoredProcedure);
        }
        public async Task<IEnumerable<string>> GetAllPageNamesAsync()
        {
            using var connection = CreateConnection();
            return await connection.QueryAsync<string>("sp_ContentPage_GetAllNames",
                commandType: CommandType.StoredProcedure);
        }
    }
}