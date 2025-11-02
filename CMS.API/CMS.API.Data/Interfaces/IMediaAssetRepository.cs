using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Threading.Tasks;

namespace CMS.API.Data.Interfaces
{
    public interface IMediaAssetRepository : IGenericRepository<MediaAsset>
    {
        Task<PagedResult<MediaAsset>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
    }
}