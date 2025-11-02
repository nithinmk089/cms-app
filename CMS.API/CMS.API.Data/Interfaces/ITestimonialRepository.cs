using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;

public interface ITestimonialRepository : IGenericRepository<Testimonial>
{
    Task<PagedResult<Testimonial>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
    Task<IEnumerable<Testimonial>> GetFeaturedAsync();
}