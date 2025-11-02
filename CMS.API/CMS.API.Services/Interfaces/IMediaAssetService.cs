using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Interfaces
{
    public interface IMediaAssetService
    {
        Task<PagedResult<MediaAsset>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
        Task<MediaAsset> GetByIdAsync(int id);
        Task<MediaAsset> CreateAsync(MediaAsset entity);
        Task<bool> UpdateAsync(MediaAsset entity);
        Task<bool> DeleteAsync(int id);
    }
}