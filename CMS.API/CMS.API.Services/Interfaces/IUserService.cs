using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Interfaces
{
    public interface IUserService
    {
        Task<PagedResult<User>> GetAllUsersAsync(int pageNumber, int pageSize, string searchQuery);
        Task<User> GetUserByIdAsync(int id);
        Task<User> CreateUserAsync(User user, string password);
        Task<bool> UpdateUserAsync(User user);
        Task<bool> ResetUserPasswordAsync(int userId, string newPassword);
        Task<bool> DeleteUserAsync(int id);
    }
}