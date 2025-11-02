using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using System.Threading.Tasks;

namespace CMS.API.Services.Services
{
    public class ContentPageService : IContentPageService
    {
        private readonly IContentPageRepository _repo;
        public ContentPageService(IContentPageRepository repo) { _repo = repo; }

        public Task<PagedResult<ContentPage>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            return _repo.GetAllAsync(pageNumber, pageSize, searchQuery);
        }

        public async Task<ContentPage> CreateAsync(ContentPage entity)
        {
            var id = await _repo.AddAsync(entity);
            entity.Id = id;
            return entity;
        }

        public Task<bool> DeleteAsync(int id) => _repo.DeleteAsync(id);
        public Task<ContentPage> GetByIdAsync(int id) => _repo.GetByIdAsync(id);
        public Task<ContentPage> GetByNameAsync(string pageName) => _repo.GetByNameAsync(pageName);
        public Task<bool> UpdateAsync(ContentPage entity) => _repo.UpdateAsync(entity);
        public Task<IEnumerable<string>> GetAllPageNamesAsync()
        {
            return _repo.GetAllPageNamesAsync();
        }
    }
}