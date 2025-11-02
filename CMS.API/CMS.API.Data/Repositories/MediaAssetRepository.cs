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
    public class MediaAssetRepository : DapperRepositoryBase, IMediaAssetRepository
    {
        public MediaAssetRepository(IConfiguration configuration) : base(configuration) { }

        public async Task<int> AddAsync(MediaAsset entity)
        {
            using var connection = CreateConnection();
            var parameters = new
            {
                p_FileName = entity.FileName,
                p_Url = entity.Url,
                p_AltText = entity.AltText
            };
            return await connection.ExecuteScalarAsync<int>("sp_MediaAsset_Create", parameters, commandType: CommandType.StoredProcedure);
        }
        public async Task<bool> UpdateAsync(MediaAsset entity)
        {
            using var connection = CreateConnection();
            var parameters = new
            {
                p_Id = entity.Id,
                p_FileName = entity.FileName,
                p_Url = entity.Url,
                p_AltText = entity.AltText
            };
            var rowsAffected = await connection.ExecuteAsync("sp_MediaAsset_Update", parameters, commandType: CommandType.StoredProcedure);
            return rowsAffected > 0;
        }

        public async Task<PagedResult<MediaAsset>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            using var connection = CreateConnection();
            var parameters = new { p_PageNumber = pageNumber, p_PageSize = pageSize, p_SearchQuery = searchQuery };
            using var multi = await connection.QueryMultipleAsync("sp_MediaAsset_GetAll", parameters, commandType: CommandType.StoredProcedure);

            var totalCount = await multi.ReadSingleAsync<int>();
            var items = (await multi.ReadAsync<MediaAsset>()).ToList();
            return new PagedResult<MediaAsset> { Items = items, TotalCount = totalCount, PageNumber = pageNumber, PageSize = pageSize };
        }

        public async Task<bool> DeleteAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.ExecuteAsync("sp_MediaAsset_Delete", new { p_Id = id }, commandType: CommandType.StoredProcedure) > 0;
        }

        public async Task<MediaAsset> GetByIdAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.QuerySingleOrDefaultAsync<MediaAsset>("sp_MediaAsset_GetById", new { p_Id = id }, commandType: CommandType.StoredProcedure);
        }
    }
}