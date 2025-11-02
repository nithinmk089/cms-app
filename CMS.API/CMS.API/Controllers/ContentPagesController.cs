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
    public class ContentPagesController : ControllerBase
    {
        private readonly IContentPageService _service;
        private readonly IMapper _mapper;

        public ContentPagesController(IContentPageService service, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
        }

        [HttpGet]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<PagedResult<ContentPage>>>> GetAll([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10, [FromQuery] string searchQuery = null)
        {
            var data = await _service.GetAllAsync(pageNumber, pageSize, searchQuery);
            return Ok(new ApiResult<PagedResult<ContentPage>>(data));
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResult<ContentPage>>> GetById(int id)
        {
            var data = await _service.GetByIdAsync(id);
            if (data == null) return NotFound(new ApiResult<ContentPage>("Content Page not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<ContentPage>(data));
        }

        [HttpGet("name/{pageName}")]
        public async Task<ActionResult<ApiResult<ContentPage>>> GetByName(string pageName)
        {
            var data = await _service.GetByNameAsync(pageName);
            if (data == null) return NotFound(new ApiResult<ContentPage>("Content Page not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<ContentPage>(data));
        }

        [HttpPost]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<ContentPage>>> Create([FromBody] ContentPageCreateDto dto)
        {
            var page = _mapper.Map<ContentPage>(dto);
            var newData = await _service.CreateAsync(page);
            return CreatedAtAction(nameof(GetById), new { id = newData.Id }, new ApiResult<ContentPage>(newData, "Page created.", HttpStatusCode.Created));
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<ContentPage>>> Update(int id, ContentPage entity)
        {
            if (id != entity.Id) return BadRequest(new ApiResult<ContentPage>("ID mismatch.", HttpStatusCode.BadRequest));

            var success = await _service.UpdateAsync(entity);
            if (!success) return NotFound(new ApiResult<ContentPage>("Content Page not found or update failed.", HttpStatusCode.NotFound));

            var updatedData = await _service.GetByIdAsync(id);
            return Ok(new ApiResult<ContentPage>(updatedData, "Content Page updated.", HttpStatusCode.OK));
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<ApiResult<object>>> Delete(int id)
        {
            var success = await _service.DeleteAsync(id);
            if (!success) return NotFound(new ApiResult<object>("Content Page not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<object>("Content Page deleted.", HttpStatusCode.OK));
        }
    }
}