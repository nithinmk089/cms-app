using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Interfaces
{
    public interface IReleaseNoteService
    {
        Task<PagedResult<ReleaseNote>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
        Task<ReleaseNote> GetByIdAsync(int id);
        Task<ReleaseNote> CreateAsync(ReleaseNote entity);
        Task<bool> UpdateAsync(ReleaseNote entity);
        Task<bool> DeleteAsync(int id);
        Task<IEnumerable<ReleaseNote>> GetPublishedByProductIdAsync(int productId);
        Task<IEnumerable<ReleaseNote>> GetAllPublicAsync();
    }
}