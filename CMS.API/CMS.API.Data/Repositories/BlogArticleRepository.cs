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
    public class BlogArticleRepository : DapperRepositoryBase, IBlogArticleRepository
    {
        public BlogArticleRepository(IConfiguration config) : base(config) { }

        public async Task<int> AddAsync(BlogArticle entity)
        {
            using var connection = CreateConnection();
            var parameters = new
            {
                p_Title = entity.Title,
                p_Slug = entity.Slug,
                p_ContentMarkdown = entity.ContentMarkdown,
                p_AuthorId = entity.AuthorId,
                p_PublishDate = entity.PublishDate,
                p_IsPublished = entity.IsPublished,
                p_MetaTitle = entity.MetaTitle,
                p_MetaDescription = entity.MetaDescription
            };
            return await connection.ExecuteScalarAsync<int>("sp_BlogArticle_Create", parameters, commandType: CommandType.StoredProcedure);
        }

        public async Task<bool> UpdateAsync(BlogArticle entity)
        {
            using var connection = CreateConnection();
            var parameters = new
            {
                p_Id = entity.Id,
                p_Title = entity.Title,
                p_Slug = entity.Slug,
                p_ContentMarkdown = entity.ContentMarkdown,
                p_AuthorId = entity.AuthorId,
                p_PublishDate = entity.PublishDate,
                p_IsPublished = entity.IsPublished,
                p_MetaTitle = entity.MetaTitle,
                p_MetaDescription = entity.MetaDescription
            };
            var rowsAffected = await connection.ExecuteAsync("sp_BlogArticle_Update", parameters, commandType: CommandType.StoredProcedure);
            return rowsAffected > 0;
        }

        public async Task<bool> IsSlugTakenAsync(string slug, int currentId)
        {
            using var connection = CreateConnection();
            var parameters = new { p_Slug = slug, p_CurrentId = currentId };
            var count = await connection.ExecuteScalarAsync<int>("sp_BlogArticle_IsSlugTaken", parameters, commandType: CommandType.StoredProcedure);
            return count > 0;
        }

        public async Task<PagedResult<BlogArticle>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            using var connection = CreateConnection();
            var parameters = new { p_PageNumber = pageNumber, p_PageSize = pageSize, p_SearchQuery = searchQuery };
            using var multi = await connection.QueryMultipleAsync("sp_BlogArticle_GetAll", parameters, commandType: CommandType.StoredProcedure);

            var totalCount = await multi.ReadSingleAsync<int>();
            var items = (await multi.ReadAsync<BlogArticle>()).ToList();
            return new PagedResult<BlogArticle> { Items = items, TotalCount = totalCount, PageNumber = pageNumber, PageSize = pageSize };
        }

        public async Task<bool> DeleteAsync(int id)
        {
            using var connection = CreateConnection();
            var parameters = new { p_Id = id };
            return await connection.ExecuteAsync("sp_BlogArticle_Delete", parameters, commandType: CommandType.StoredProcedure) > 0;
        }

        public async Task<BlogArticle> GetByIdAsync(int id)
        {
            using var connection = CreateConnection();
            var parameters = new { p_Id = id };
            return await connection.QuerySingleOrDefaultAsync<BlogArticle>("sp_BlogArticle_GetById", parameters, commandType: CommandType.StoredProcedure);
        }
        public async Task<BlogArticle> GetBySlugAsync(string slug)
        {
            using var connection = CreateConnection();
            var parameters = new { p_Slug = slug };
            return await connection.QuerySingleOrDefaultAsync<BlogArticle>(
                "sp_BlogArticle_GetBySlug", parameters, commandType: CommandType.StoredProcedure);
        }

        public async Task<IEnumerable<BlogArticleSlugDto>> GetPublishedSlugsAsync()
        {
            using var connection = CreateConnection();
            return await connection.QueryAsync<BlogArticleSlugDto>(
                "sp_BlogArticle_GetPublishedSlugs", commandType: CommandType.StoredProcedure);
        }
        public async Task<PagedResult<BlogArticle>> GetAllPublishedAsync(int pageNumber, int pageSize)
        {
            using var connection = CreateConnection();
            var parameters = new { p_PageNumber = pageNumber, p_PageSize = pageSize };
            using var multi = await connection.QueryMultipleAsync("sp_BlogArticle_GetAll_Public", parameters, commandType: CommandType.StoredProcedure);

            var totalCount = await multi.ReadSingleAsync<int>();
            var items = (await multi.ReadAsync<BlogArticle>()).ToList();
            return new PagedResult<BlogArticle> { Items = items, TotalCount = totalCount, PageNumber = pageNumber, PageSize = pageSize };
        }
        public async Task<IEnumerable<BlogArticle>> GetAllPublishedByCategoryAsync(string categorySlug)
        {
            using var connection = CreateConnection();
            return await connection.QueryAsync<BlogArticle>("sp_Public_GetArticlesByCategorySlug", new { p_CategorySlug = categorySlug }, commandType: CommandType.StoredProcedure);
        }
    }
}