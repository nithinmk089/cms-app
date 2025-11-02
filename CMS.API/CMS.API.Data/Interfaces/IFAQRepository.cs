using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Data.Interfaces
{
    public interface IFAQRepository : IGenericRepository<FAQ>
    {
        Task<PagedResult<FAQ>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
        Task<IEnumerable<FAQ>> GetAllPublicAsync();
    }
}