using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Interfaces
{
    public interface IFAQService
    {
        Task<PagedResult<FAQ>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
        Task<FAQ> GetByIdAsync(int id);
        Task<FAQ> CreateAsync(FAQ faq);
        Task<bool> UpdateAsync(FAQ faq);
        Task<bool> DeleteAsync(int id);
        Task<IEnumerable<FAQ>> GetAllPublicAsync();
    }
}