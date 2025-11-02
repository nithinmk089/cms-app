using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Threading.Tasks;

namespace CMS.API.Data.Interfaces
{
    public interface IBlogArticleRepository : IGenericRepository<BlogArticle>
    {
        Task<PagedResult<BlogArticle>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
        Task<bool> IsSlugTakenAsync(string slug, int currentId);
        Task<BlogArticle> GetBySlugAsync(string slug);
        Task<IEnumerable<BlogArticleSlugDto>> GetPublishedSlugsAsync();
        Task<PagedResult<BlogArticle>> GetAllPublishedAsync(int pageNumber, int pageSize);
        Task<IEnumerable<BlogArticle>> GetAllPublishedByCategoryAsync(string categorySlug);
    }
}