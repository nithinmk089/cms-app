using System.ComponentModel.DataAnnotations;
namespace CMS.API.Models.Models
{
    public class TestimonialCreateDto
    {
        public int? ProductId { get; set; }
        public string CustomerName { get; set; }
        public string Quote { get; set; }
        public bool IsFeatured { get; set; }
    }
}