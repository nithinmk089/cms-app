using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Data.Interfaces
{
    public interface IReleaseNoteRepository : IGenericRepository<ReleaseNote>
    {
        Task<PagedResult<ReleaseNote>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
        Task<IEnumerable<ReleaseNote>> GetPublishedByProductIdAsync(int productId);
        Task<IEnumerable<ReleaseNote>> GetAllPublicAsync();
    }
}