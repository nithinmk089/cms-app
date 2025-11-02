using AutoMapper;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Net;
using System.Security.Claims;
using System.Threading.Tasks;

namespace CMS.API.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    [Authorize(Roles = "Admin")] 
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IMapper _mapper;

        public UsersController(IUserService userService, IMapper mapper)
        {
            _userService = userService;
            _mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResult<PagedResult<UserDto>>>> GetAll([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10, [FromQuery] string searchQuery = null)
        {
            var pagedUsers = await _userService.GetAllUsersAsync(pageNumber, pageSize, searchQuery);
            var pagedUserDtos = new PagedResult<UserDto>
            {
                Items = _mapper.Map<List<UserDto>>(pagedUsers.Items),
                TotalCount = pagedUsers.TotalCount,
                PageNumber = pagedUsers.PageNumber,
                PageSize = pagedUsers.PageSize
            };

            return Ok(new ApiResult<PagedResult<UserDto>>(pagedUserDtos));
        }

        [HttpPost]
        public async Task<ActionResult<ApiResult<UserDto>>> Create([FromBody] UserCreateDto dto)
        {
            var user = _mapper.Map<User>(dto);
            var newUser = await _userService.CreateUserAsync(user, dto.Password);
            return Ok(new ApiResult<UserDto>(_mapper.Map<UserDto>(newUser)));
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<ApiResult<UserDto>>> Update(int id, [FromBody] UserUpdateDto dto)
        {
            var userToUpdate = new User
            {
                Id = id,
                Username = dto.Username,
                Role = dto.Role
            };

            var success = await _userService.UpdateUserAsync(userToUpdate);
            if (!success)
            {
                return NotFound(new ApiResult<UserDto>("User not found or update failed.", HttpStatusCode.NotFound));
            }

            var updatedUser = await _userService.GetUserByIdAsync(id);
            return Ok(new ApiResult<UserDto>(_mapper.Map<UserDto>(updatedUser), "User updated successfully.", HttpStatusCode.OK));
        }

        [HttpPost("{id}/reset-password")]
        public async Task<ActionResult<ApiResult<object>>> ResetPassword(int id, [FromBody] PasswordResetDto dto)
        {
            var success = await _userService.ResetUserPasswordAsync(id, dto.NewPassword);
            if (!success) return NotFound(new ApiResult<object>("User not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<object>("Password reset successfully.", HttpStatusCode.OK));
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult<ApiResult<object>>> Delete(int id)
        {
            var currentUserIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
            bool isDeletingSelf = !string.IsNullOrEmpty(currentUserIdClaim) &&
                                  int.TryParse(currentUserIdClaim, out int currentUserId) &&
                                  currentUserId == id;

            var success = await _userService.DeleteUserAsync(id);

            if (!success)
            {
                return BadRequest(new ApiResult<object>("User deletion failed. The user may not exist or is the last admin.", HttpStatusCode.BadRequest));
            }

            if (isDeletingSelf)
            {
                return Ok(new ApiResult<object>(
                    new { autoLogout = true },
                    "User deleted successfully. You will be logged out.",
                    HttpStatusCode.OK));
            }
            return Ok(new ApiResult<object>(null, "User deleted.", HttpStatusCode.OK));
        }
    }
}