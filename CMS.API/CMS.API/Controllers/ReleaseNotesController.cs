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
    public class ReleaseNotesController : ControllerBase
    {
        private readonly IMapper _mapper;
        private readonly IReleaseNoteService _service;
        public ReleaseNotesController(IReleaseNoteService service, IMapper mapper) { 
            _service = service; 
            _mapper = mapper; 
        }

        [HttpGet]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<PagedResult<ReleaseNote>>>> GetAll([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10, [FromQuery] string searchQuery = null)
        {
            var data = await _service.GetAllAsync(pageNumber, pageSize, searchQuery);
            return Ok(new ApiResult<PagedResult<ReleaseNote>>(data));
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResult<ReleaseNote>>> GetById(int id)
        {
            var data = await _service.GetByIdAsync(id);
            if (data == null) return NotFound(new ApiResult<ReleaseNote>("Release Note not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<ReleaseNote>(data));
        }

        [HttpPost]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<ReleaseNote>>> Create([FromBody] ReleaseNoteCreateDto dto)
        {
            var note = _mapper.Map<ReleaseNote>(dto);
            var newData = await _service.CreateAsync(note);
            return CreatedAtAction(nameof(GetById), new { id = newData.Id }, new ApiResult<ReleaseNote>(newData, "Note created.", HttpStatusCode.Created));
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<ReleaseNote>>> Update(int id, ReleaseNote entity)
        {
            if (id != entity.Id) return BadRequest(new ApiResult<ReleaseNote>("ID mismatch.", HttpStatusCode.BadRequest));

            var success = await _service.UpdateAsync(entity);
            if (!success) return NotFound(new ApiResult<ReleaseNote>("Release Note not found or update failed.", HttpStatusCode.NotFound));

            var updatedData = await _service.GetByIdAsync(id);
            return Ok(new ApiResult<ReleaseNote>(updatedData, "Release Note updated.", HttpStatusCode.OK));
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<ApiResult<object>>> Delete(int id)
        {
            var success = await _service.DeleteAsync(id);
            if (!success) return NotFound(new ApiResult<object>("Release Note not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<object>("Release Note deleted.", HttpStatusCode.OK));
        }
    }
}