using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Services
{
    public class MediaAssetService : IMediaAssetService
    {
        private readonly IMediaAssetRepository _repo;
        public MediaAssetService(IMediaAssetRepository repo) { _repo = repo; }

        public async Task<MediaAsset> CreateAsync(MediaAsset entity)
        {
            var id = await _repo.AddAsync(entity);
            entity.Id = id;
            return entity;
        }

        public async Task<bool> DeleteAsync(int id) => await _repo.DeleteAsync(id);
        public Task<PagedResult<MediaAsset>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            return _repo.GetAllAsync(pageNumber, pageSize, searchQuery);
        }
        public async Task<MediaAsset> GetByIdAsync(int id) => await _repo.GetByIdAsync(id);
        public async Task<bool> UpdateAsync(MediaAsset entity) => await _repo.UpdateAsync(entity);
    }
}