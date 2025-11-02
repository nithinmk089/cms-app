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
    public class ReleaseNoteRepository : DapperRepositoryBase, IReleaseNoteRepository
    {
        public ReleaseNoteRepository(IConfiguration configuration) : base(configuration) { }

        public async Task<int> AddAsync(ReleaseNote entity)
        {
            using var connection = CreateConnection();
            var parameters = new
            {
                p_ProductId = entity.ProductId,
                p_Version = entity.Version,
                p_NotesMarkdown = entity.NotesMarkdown,
                p_ReleaseDate = entity.ReleaseDate,
                p_IsPublished = entity.IsPublished
            };
            return await connection.ExecuteScalarAsync<int>("sp_ReleaseNote_Create", parameters, commandType: CommandType.StoredProcedure);
        }

        public async Task<bool> UpdateAsync(ReleaseNote entity)
        {
            using var connection = CreateConnection();
            var parameters = new
            {
                p_Id = entity.Id,
                p_ProductId = entity.ProductId,
                p_Version = entity.Version,
                p_NotesMarkdown = entity.NotesMarkdown,
                p_ReleaseDate = entity.ReleaseDate,
                p_IsPublished = entity.IsPublished
            };
            var rowsAffected = await connection.ExecuteAsync("sp_ReleaseNote_Update", parameters, commandType: CommandType.StoredProcedure);
            return rowsAffected > 0;
        }

        public async Task<PagedResult<ReleaseNote>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            using var connection = CreateConnection();
            var parameters = new { p_PageNumber = pageNumber, p_PageSize = pageSize, p_SearchQuery = searchQuery };
            using var multi = await connection.QueryMultipleAsync("sp_ReleaseNote_GetAll", parameters, commandType: CommandType.StoredProcedure);

            var totalCount = await multi.ReadSingleAsync<int>();
            var items = (await multi.ReadAsync<ReleaseNote>()).ToList();
            return new PagedResult<ReleaseNote> { Items = items, TotalCount = totalCount, PageNumber = pageNumber, PageSize = pageSize };
        }

        public async Task<bool> DeleteAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.ExecuteAsync("sp_ReleaseNote_Delete", new { p_Id = id }, commandType: CommandType.StoredProcedure) > 0;
        }

        public async Task<ReleaseNote> GetByIdAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.QuerySingleOrDefaultAsync<ReleaseNote>("sp_ReleaseNote_GetById", new { p_Id = id }, commandType: CommandType.StoredProcedure);
        }

        public async Task<IEnumerable<ReleaseNote>> GetPublishedByProductIdAsync(int productId)
        {
            using var connection = CreateConnection();
            return await connection.QueryAsync<ReleaseNote>("sp_ReleaseNote_GetPublishedByProductId",
                new { p_ProductId = productId }, commandType: CommandType.StoredProcedure);
        }

        public async Task<IEnumerable<ReleaseNote>> GetAllPublicAsync()
        {
            using var connection = CreateConnection();
            return await connection.QueryAsync<ReleaseNote>("sp_ReleaseNote_GetAll_Public",
                commandType: CommandType.StoredProcedure);
        }
    }
}