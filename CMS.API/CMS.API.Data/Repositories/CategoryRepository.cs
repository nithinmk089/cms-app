using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using Dapper;
using Microsoft.Extensions.Configuration;
using System.Collections.Generic;
using System.Data;
using System.Threading.Tasks;

namespace CMS.API.Data.Repositories
{
    public class CategoryRepository : DapperRepositoryBase, ICategoryRepository
    {
        public CategoryRepository(IConfiguration configuration) : base(configuration) { }

        public async Task<int> AddAsync(Category entity)
        {
            using var connection = CreateConnection();
            return await connection.ExecuteScalarAsync<int>("sp_Category_Create", new { p_Name = entity.Name, p_Slug = entity.Slug }, commandType: CommandType.StoredProcedure);
        }

        public async Task<IEnumerable<Category>> GetAllAsync()
        {
            using var connection = CreateConnection();
            return await connection.QueryAsync<Category>("sp_Category_GetAll", commandType: CommandType.StoredProcedure);
        }

        public async Task AddToArticleAsync(int articleId, int categoryId)
        {
            using var connection = CreateConnection();
            await connection.ExecuteAsync("sp_BlogArticle_AddCategory", new { p_BlogArticleId = articleId, p_CategoryId = categoryId }, commandType: CommandType.StoredProcedure);
        }

        public async Task ClearFromArticleAsync(int articleId)
        {
            using var connection = CreateConnection();
            await connection.ExecuteAsync("sp_BlogArticle_ClearCategories", new { p_BlogArticleId = articleId }, commandType: CommandType.StoredProcedure);
        }

        public async Task<IEnumerable<Category>> GetByArticleIdAsync(int articleId)
        {
            using var connection = CreateConnection();
            return await connection.QueryAsync<Category>("sp_BlogArticle_GetCategories", new { p_BlogArticleId = articleId }, commandType: CommandType.StoredProcedure);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.ExecuteAsync("sp_Category_Delete", new { p_Id = id }, commandType: CommandType.StoredProcedure) > 0;
        }

        public async Task<bool> UpdateAsync(Category entity)
        {
            using var connection = CreateConnection();
            var rowsAffected = await connection.ExecuteAsync("sp_Category_Update", new { p_Id = entity.Id, p_Name = entity.Name, p_Slug = entity.Slug }, commandType: CommandType.StoredProcedure);
            return rowsAffected > 0;
        }

        public async Task<Category> GetByIdAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.QuerySingleOrDefaultAsync<Category>("sp_Category_GetById", new { p_Id = id }, commandType: CommandType.StoredProcedure);
        }
    }
}