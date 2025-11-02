using CMS.API.Models.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Data.Interfaces
{
    public interface ICategoryRepository : IGenericRepository<Category>
    {
        Task<IEnumerable<Category>> GetAllAsync();
        Task AddToArticleAsync(int articleId, int categoryId);
        Task ClearFromArticleAsync(int articleId);
        Task<IEnumerable<Category>> GetByArticleIdAsync(int articleId);
        Task<Category> GetByIdAsync(int id);
        Task<bool> UpdateAsync(Category entity);
    }
}