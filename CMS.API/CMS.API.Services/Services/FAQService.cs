using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Services
{
    public class FAQService : IFAQService
    {
        private readonly IFAQRepository _repo;
        public FAQService(IFAQRepository repo) { _repo = repo; }

        public async Task<FAQ> CreateAsync(FAQ entity)
        {
            var id = await _repo.AddAsync(entity);
            entity.Id = id;
            return entity;
        }
        public async Task<bool> DeleteAsync(int id) => await _repo.DeleteAsync(id);
        public Task<PagedResult<FAQ>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            return _repo.GetAllAsync(pageNumber, pageSize, searchQuery);
        }
        public async Task<FAQ> GetByIdAsync(int id) => await _repo.GetByIdAsync(id);
        public async Task<bool> UpdateAsync(FAQ entity) => await _repo.UpdateAsync(entity);
        public Task<IEnumerable<FAQ>> GetAllPublicAsync()
        {
            return _repo.GetAllPublicAsync();
        }
    }
}