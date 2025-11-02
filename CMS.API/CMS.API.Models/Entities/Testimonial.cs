namespace CMS.API.Models.Entities
{
    public class Testimonial : BaseEntity
    {
        public int? ProductId { get; set; } // Nullable to handle product deletion
        public string CustomerName { get; set; }
        public string Quote { get; set; }
        public bool IsFeatured { get; set; }
    }
}