using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CMS.API.Models.Models
{
    public class PasswordResetDto
    {
        [Required]
        [MinLength(8)]
        public string NewPassword { get; set; }
    }
}
