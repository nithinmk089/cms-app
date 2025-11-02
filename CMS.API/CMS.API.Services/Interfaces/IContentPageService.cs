using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Threading.Tasks;

namespace CMS.API.Services.Interfaces
{
    public interface IContentPageService
    {
        Task<PagedResult<ContentPage>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
        Task<ContentPage> GetByIdAsync(int id);
        Task<ContentPage> GetByNameAsync(string pageName);
        Task<ContentPage> CreateAsync(ContentPage entity);
        Task<bool> UpdateAsync(ContentPage entity);
        Task<bool> DeleteAsync(int id);
        Task<IEnumerable<string>> GetAllPageNamesAsync();
    }
}