using System.ComponentModel.DataAnnotations;

namespace CMS.API.Models.Models
{
    public class LoginRequestDto
    {
        [Required]
        public string Username { get; set; }
        [Required]
        public string Password { get; set; }
    }
}