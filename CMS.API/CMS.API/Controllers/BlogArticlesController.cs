﻿using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using System.Net;
using System.Threading.Tasks;
using System.Text.Json;
using System.Collections.Generic;

namespace CMS.API.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public class BlogArticlesController : ControllerBase
    {
        private readonly IBlogArticleService _service;
        private readonly IMapper _mapper;

        public BlogArticlesController(IBlogArticleService service, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
        }

        [HttpGet]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<PagedResult<BlogArticle>>>> GetAll(
            [FromQuery] int pageNumber = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] string searchQuery = null)
        {
            var data = await _service.GetAllAsync(pageNumber, pageSize, searchQuery);
            return Ok(new ApiResult<PagedResult<BlogArticle>>(data));
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<BlogArticle>>> GetById(int id)
        {
            var data = await _service.GetByIdAsync(id);
            if (data == null) return NotFound(new ApiResult<BlogArticle>("Article not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<BlogArticle>(data));
        }

        [HttpPost]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<BlogArticle>>> Create([FromBody] BlogArticleCreateDto dto)
        {
            if (await _service.IsSlugTakenAsync(dto.Slug, 0))
            {
                return BadRequest(new ApiResult<object>("This URL slug is already in use by another article.", HttpStatusCode.BadRequest));
            }

            var newData = await _service.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = newData.Id }, new ApiResult<BlogArticle>(newData, "Article created.", HttpStatusCode.Created));
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<BlogArticle>>> Update(int id, [FromBody] JsonElement payload)
        {
            var entity = JsonSerializer.Deserialize<BlogArticle>(payload.ToString(), new JsonSerializerOptions { PropertyNameCaseInsensitive = true });

            var categoryIdStrings = JsonSerializer.Deserialize<List<string>>(payload.GetProperty("categoryIds").ToString());
            var categoryIds = categoryIdStrings.Select(int.Parse).ToList();

            if (id != entity.Id)
                return BadRequest(new ApiResult<BlogArticle>("ID mismatch.", HttpStatusCode.BadRequest));

            if (await _service.IsSlugTakenAsync(entity.Slug, id))
            {
                return BadRequest(new ApiResult<object>("This URL slug is already in use by another article.", HttpStatusCode.BadRequest));
            }

            var success = await _service.UpdateAsync(entity, categoryIds);
            if (!success)
                return NotFound(new ApiResult<BlogArticle>("Article not found or update failed.", HttpStatusCode.NotFound));

            var updatedData = await _service.GetByIdAsync(id);
            return Ok(new ApiResult<BlogArticle>(updatedData, "Article updated.", HttpStatusCode.OK));
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<ApiResult<object>>> Delete(int id)
        {
            var success = await _service.DeleteAsync(id);
            if (!success) return NotFound(new ApiResult<object>("Article not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<object>("Article deleted successfully.", HttpStatusCode.OK));
        }
    }
}