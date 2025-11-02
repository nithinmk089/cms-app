using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Threading.Tasks;

namespace CMS.API.Services.Interfaces
{
    public interface IContactSubmissionService
    {
        Task<ContactSubmission> CreateAsync(ContactSubmissionDto dto);
        Task<PagedResult<ContactSubmission>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
        Task<ContactSubmission> GetByIdAsync(int id);
        Task<bool> MarkAsReadAsync(int id);
        Task<bool> DeleteAsync(int id);
    }
}