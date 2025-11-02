using CMS.API.Models.Models;
using System.Threading.Tasks;

namespace CMS.API.Services.Interfaces
{
    public interface IAuthService
    {
        Task<LoginResponseDto> LoginAsync(LoginRequestDto loginRequest);
    }
}