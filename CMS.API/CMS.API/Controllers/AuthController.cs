using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Net;
using System.Threading.Tasks;

namespace CMS.API.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("login")]
        [ProducesResponseType(typeof(ApiResult<LoginResponseDto>), 200)]
        [ProducesResponseType(typeof(ApiResult<object>), 401)]
        public async Task<ActionResult<ApiResult<LoginResponseDto>>> Login([FromBody] LoginRequestDto model)
        {
            var response = await _authService.LoginAsync(model);

            if (response == null)
            {
                // Return a standardized 401 Unauthorized response
                var errorResult = new ApiResult<LoginResponseDto>("Invalid username or password.", HttpStatusCode.Unauthorized);
                return Unauthorized(errorResult);
            }

            // Return a standardized 200 OK success response
            var successResult = new ApiResult<LoginResponseDto>(response);
            return Ok(successResult);
        }

        [HttpGet("hash/{password}")]
        [AllowAnonymous] // So we can call it without logging in
        public IActionResult HashPassword(string password)
        {
            if (string.IsNullOrEmpty(password))
            {
                return BadRequest("Password cannot be empty.");
            }

            // Generate a hash using your project's BCrypt library
            string hashedPassword = BCrypt.Net.BCrypt.HashPassword(password);

            // Return the hash as a simple string
            return Ok(hashedPassword);
        }
    }
}