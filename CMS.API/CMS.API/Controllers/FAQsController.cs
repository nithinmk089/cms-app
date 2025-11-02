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
    public class FAQsController : ControllerBase
    {
        private readonly IFAQService _service;
        private readonly IMapper _mapper;

        public FAQsController(IFAQService service, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResult<IEnumerable<FAQ>>>> GetAll([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10, [FromQuery] string searchQuery = null)
        {
            var data = await _service.GetAllAsync(pageNumber, pageSize, searchQuery);
            return Ok(new ApiResult<PagedResult<FAQ>>(data));
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResult<FAQ>>> GetById(int id)
        {
            var data = await _service.GetByIdAsync(id);
            if (data == null) return NotFound(new ApiResult<FAQ>("FAQ not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<FAQ>(data));
        }

        [HttpPost]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<FAQ>>> Create([FromBody] FaqCreateDto dto)
        {
            var faq = _mapper.Map<FAQ>(dto);
            var newData = await _service.CreateAsync(faq);
            return CreatedAtAction(nameof(GetById), new { id = newData.Id }, new ApiResult<FAQ>(newData, "FAQ created.", HttpStatusCode.Created));
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<FAQ>>> Update(int id, FAQ entity)
        {
            if (id != entity.Id) return BadRequest(new ApiResult<FAQ>("ID mismatch.", HttpStatusCode.BadRequest));
            var success = await _service.UpdateAsync(entity);
            if (!success) return NotFound(new ApiResult<FAQ>("FAQ not found or update failed.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<FAQ>(await _service.GetByIdAsync(id), "FAQ updated.", HttpStatusCode.OK));
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<ApiResult<object>>> Delete(int id)
        {
            var success = await _service.DeleteAsync(id);
            if (!success) return NotFound(new ApiResult<object>("FAQ not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<object>("FAQ deleted.", HttpStatusCode.OK));
        }
    }
}