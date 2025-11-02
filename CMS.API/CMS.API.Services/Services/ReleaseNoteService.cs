using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Services
{
    public class ReleaseNoteService : IReleaseNoteService
    {
        private readonly IReleaseNoteRepository _repo;
        public ReleaseNoteService(IReleaseNoteRepository repo) { _repo = repo; }

        public async Task<ReleaseNote> CreateAsync(ReleaseNote entity)
        {
            var id = await _repo.AddAsync(entity);
            entity.Id = id;
            return entity;
        }

        public async Task<bool> DeleteAsync(int id) => await _repo.DeleteAsync(id);
        public Task<PagedResult<ReleaseNote>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            return _repo.GetAllAsync(pageNumber, pageSize, searchQuery);
        }
        public async Task<ReleaseNote> GetByIdAsync(int id) => await _repo.GetByIdAsync(id);
        public async Task<bool> UpdateAsync(ReleaseNote entity) => await _repo.UpdateAsync(entity);
        public Task<IEnumerable<ReleaseNote>> GetPublishedByProductIdAsync(int productId)
        {
            return _repo.GetPublishedByProductIdAsync(productId);
        }

        public Task<IEnumerable<ReleaseNote>> GetAllPublicAsync()
        {
            return _repo.GetAllPublicAsync();
        }
    }
}