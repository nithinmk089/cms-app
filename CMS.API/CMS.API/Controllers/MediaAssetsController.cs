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
    public class MediaAssetsController : ControllerBase
    {
        private readonly IMapper _mapper;
        private readonly IMediaAssetService _service;
        public MediaAssetsController(IMediaAssetService service, IMapper mapper) { 
            _service = service; 
            _mapper = mapper; 
        }

        [HttpGet]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<PagedResult<MediaAsset>>>> GetAll([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10, [FromQuery] string searchQuery = null)
        {
            var data = await _service.GetAllAsync(pageNumber, pageSize, searchQuery);
            return Ok(new ApiResult<PagedResult<MediaAsset>>(data));
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<MediaAsset>>> GetById(int id)
        {
            var data = await _service.GetByIdAsync(id);
            if (data == null) return NotFound(new ApiResult<MediaAsset>("Media Asset not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<MediaAsset>(data));
        }

        [HttpPost]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<MediaAsset>>> Create([FromBody] MediaAssetCreateDto dto)
        {
            var asset = _mapper.Map<MediaAsset>(dto);
            var newData = await _service.CreateAsync(asset);
            return CreatedAtAction(nameof(GetById), new { id = newData.Id }, new ApiResult<MediaAsset>(newData, "Asset created.", HttpStatusCode.Created));
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<MediaAsset>>> Update(int id, MediaAsset entity)
        {
            if (id != entity.Id) return BadRequest(new ApiResult<MediaAsset>("ID mismatch.", HttpStatusCode.BadRequest));

            var success = await _service.UpdateAsync(entity);
            if (!success) return NotFound(new ApiResult<MediaAsset>("Media Asset not found or update failed.", HttpStatusCode.NotFound));

            var updatedData = await _service.GetByIdAsync(id);
            return Ok(new ApiResult<MediaAsset>(updatedData, "Media Asset updated.", HttpStatusCode.OK));
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<ApiResult<object>>> Delete(int id)
        {
            var success = await _service.DeleteAsync(id);
            if (!success) return NotFound(new ApiResult<object>("Media Asset not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<object>("Media Asset deleted.", HttpStatusCode.OK));
        }
    }
}