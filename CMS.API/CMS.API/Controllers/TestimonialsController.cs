using AutoMapper;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Net;
using System.Threading.Tasks;

namespace CMS.API.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public class TestimonialsController : ControllerBase
    {
        private readonly IMapper _mapper;
        private readonly ITestimonialService _service;
        public TestimonialsController(ITestimonialService service, IMapper mapper) { 
            _service = service; 
            _mapper = mapper; 
        }

        [HttpGet]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<PagedResult<Testimonial>>>> GetAll([FromQuery] int pageNumber = 1,[FromQuery] int pageSize = 10,[FromQuery] string searchQuery = null)
        {
            var data = await _service.GetAllAsync(pageNumber, pageSize, searchQuery);
            return Ok(new ApiResult<PagedResult<Testimonial>>(data));
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResult<Testimonial>>> GetById(int id)
        {
            var data = await _service.GetByIdAsync(id);
            if (data == null) return NotFound(new ApiResult<Testimonial>("Testimonial not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<Testimonial>(data));
        }

        [HttpPost]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<Testimonial>>> Create([FromBody] TestimonialCreateDto dto)
        {
            var testimonial = _mapper.Map<Testimonial>(dto);
            var newData = await _service.CreateAsync(testimonial);
            return CreatedAtAction(nameof(GetById), new { id = newData.Id }, new ApiResult<Testimonial>(newData, "Testimonial created.", HttpStatusCode.Created));
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<Testimonial>>> Update(int id, Testimonial entity)
        {
            if (id != entity.Id) return BadRequest(new ApiResult<Testimonial>("ID mismatch.", HttpStatusCode.BadRequest));

            var success = await _service.UpdateAsync(entity);
            if (!success) return NotFound(new ApiResult<Testimonial>("Testimonial not found or update failed.", HttpStatusCode.NotFound));

            var updatedData = await _service.GetByIdAsync(id);
            return Ok(new ApiResult<Testimonial>(updatedData, "Testimonial updated.", HttpStatusCode.OK));
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<ApiResult<object>>> Delete(int id)
        {
            var success = await _service.DeleteAsync(id);
            if (!success) return NotFound(new ApiResult<object>("Testimonial not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<object>("Testimonial deleted.", HttpStatusCode.OK));
        }
    }
}