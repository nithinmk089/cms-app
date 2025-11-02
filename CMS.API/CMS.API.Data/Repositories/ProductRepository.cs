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
    public class ProductRepository : DapperRepositoryBase, IProductRepository
    {
        public ProductRepository(IConfiguration configuration) : base(configuration) { }

        public async Task<int> AddAsync(Product entity)
        {
            using var connection = CreateConnection();
            var parameters = new
            {
                p_Name = entity.Name,
                p_Tagline = entity.Tagline,
                p_MarketingDescriptionMarkdown = entity.MarketingDescriptionMarkdown,
                p_FeaturesList = entity.FeaturesList,
                p_CodeCanyonUrl = entity.CodeCanyonUrl,
                p_LiveDemoUrl = entity.LiveDemoUrl,
                p_IsPublished = entity.IsPublished,
                p_MetaTitle = entity.MetaTitle,
                p_MetaDescription = entity.MetaDescription
            };
            return await connection.ExecuteScalarAsync<int>("sp_Product_Create", parameters, commandType: CommandType.StoredProcedure);
        }

        public async Task<bool> UpdateAsync(Product entity)
        {
            using var connection = CreateConnection();
            var parameters = new
            {
                p_Id = entity.Id,
                p_Name = entity.Name,
                p_Tagline = entity.Tagline,
                p_MarketingDescriptionMarkdown = entity.MarketingDescriptionMarkdown,
                p_FeaturesList = entity.FeaturesList,
                p_CodeCanyonUrl = entity.CodeCanyonUrl,
                p_LiveDemoUrl = entity.LiveDemoUrl,
                p_IsPublished = entity.IsPublished,
                p_MetaTitle = entity.MetaTitle,
                p_MetaDescription = entity.MetaDescription
            };
            var rowsAffected = await connection.ExecuteAsync("sp_Product_Update", parameters, commandType: CommandType.StoredProcedure);
            return rowsAffected > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            using var connection = CreateConnection();
            var rowsAffected = await connection.ExecuteAsync(
                "sp_Product_Delete", new { p_Id = id }, commandType: CommandType.StoredProcedure);
            return rowsAffected > 0;
        }

        public async Task<PagedResult<Product>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            using var connection = CreateConnection();
            var parameters = new { p_PageNumber = pageNumber, p_PageSize = pageSize, p_SearchQuery = searchQuery };

            using var multi = await connection.QueryMultipleAsync("sp_Product_GetAll", parameters, commandType: CommandType.StoredProcedure);

            var totalCount = await multi.ReadSingleAsync<int>();
            var items = (await multi.ReadAsync<Product>()).ToList();

            return new PagedResult<Product>
            {
                Items = items,
                TotalCount = totalCount,
                PageNumber = pageNumber,
                PageSize = pageSize
            };
        }

        public async Task<Product> GetByIdAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.QuerySingleOrDefaultAsync<Product>(
                "sp_Product_GetById", new { p_Id = id }, commandType: CommandType.StoredProcedure);
        }

        public async Task<IEnumerable<Product>> GetPublishedProductsAsync()
        {
            using var connection = CreateConnection();
            return await connection.QueryAsync<Product>(
                "sp_Product_GetPublished", commandType: CommandType.StoredProcedure);
        }
        public async Task<IEnumerable<Product>> GetAllSimpleAsync()
        {
            using var connection = CreateConnection();
            return await connection.QueryAsync<Product>("sp_Product_GetAll_Simple", commandType: CommandType.StoredProcedure);
        }
        public async Task<IEnumerable<Product>> GetFeaturedProductsAsync()
        {
            using var connection = CreateConnection();
            return await connection.QueryAsync<Product>(
                "sp_Product_GetFeatured", commandType: CommandType.StoredProcedure);
        }
        public async Task<IEnumerable<int>> GetPublishedProductIdsAsync()
        {
            using var connection = CreateConnection();
            return await connection.QueryAsync<int>("SELECT Id FROM Products WHERE IsPublished = TRUE");
        }
    }
}