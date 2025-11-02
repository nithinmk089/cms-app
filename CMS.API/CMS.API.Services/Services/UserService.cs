using BCrypt.Net;
using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;

        public UserService(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }

        public async Task<User> CreateUserAsync(User user, string password)
        {
            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(password, 12);
            var newId = await _userRepository.AddAsync(user);
            user.Id = newId;
            return user;
        }

        public async Task<bool> UpdateUserAsync(User user)
        {
            return await _userRepository.UpdateAsync(user);
        }

        public async Task<bool> ResetUserPasswordAsync(int userId, string newPassword)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null) return false;

            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(newPassword, 12);
            return await _userRepository.UpdateAsync(user);
        }

        public Task<PagedResult<User>> GetAllUsersAsync(int pageNumber, int pageSize, string searchQuery)
        {
            return _userRepository.GetAllAsync(pageNumber, pageSize, searchQuery);
        }
        public async Task<User> GetUserByIdAsync(int id) => await _userRepository.GetByIdAsync(id);
        public async Task<bool> DeleteUserAsync(int id) => await _userRepository.DeleteAsync(id);
    }
}