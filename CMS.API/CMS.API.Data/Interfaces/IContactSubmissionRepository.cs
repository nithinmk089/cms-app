using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Threading.Tasks;

namespace CMS.API.Data.Interfaces
{
    public interface IContactSubmissionRepository : IGenericRepository<ContactSubmission>
    {
        Task<PagedResult<ContactSubmission>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
        Task<bool> MarkAsReadAsync(int id);
        Task<int> GetUnreadCountAsync();
    }
}