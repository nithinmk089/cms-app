using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Threading.Tasks;

namespace CMS.API.Data.Interfaces
{
    public interface IUserRepository : IGenericRepository<User>
    {
        Task<PagedResult<User>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
        Task<User> GetByUsernameAsync(string username);
    }
}