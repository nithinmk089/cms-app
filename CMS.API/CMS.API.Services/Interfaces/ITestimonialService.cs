using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Interfaces
{
    public interface ITestimonialService
    {
        Task<PagedResult<Testimonial>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
        Task<Testimonial> GetByIdAsync(int id);
        Task<Testimonial> CreateAsync(Testimonial entity);
        Task<bool> UpdateAsync(Testimonial entity);
        Task<bool> DeleteAsync(int id);
        Task<IEnumerable<Testimonial>> GetFeaturedAsync();
    }
}