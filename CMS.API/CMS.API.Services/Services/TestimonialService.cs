using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Services
{
    public class TestimonialService : ITestimonialService
    {
        private readonly ITestimonialRepository _repo;
        public TestimonialService(ITestimonialRepository repo) { _repo = repo; }

        public async Task<Testimonial> CreateAsync(Testimonial entity)
        {
            var id = await _repo.AddAsync(entity);
            entity.Id = id;
            return entity;
        }

        public async Task<bool> DeleteAsync(int id) => await _repo.DeleteAsync(id);
        public Task<PagedResult<Testimonial>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            return _repo.GetAllAsync(pageNumber, pageSize, searchQuery);
        }
        public async Task<Testimonial> GetByIdAsync(int id) => await _repo.GetByIdAsync(id);
        public async Task<bool> UpdateAsync(Testimonial entity) => await _repo.UpdateAsync(entity);
        public Task<IEnumerable<Testimonial>> GetFeaturedAsync()
        {
            return _repo.GetFeaturedAsync();
        }
    }
}