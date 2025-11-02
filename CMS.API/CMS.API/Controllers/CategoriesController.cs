using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Net;

[ApiController]
[Route("api/v1/[controller]")]
[Authorize(Roles = "Admin,ContentEditor")]
public class CategoriesController : ControllerBase
{
    private readonly ICategoryService _service;

    public CategoriesController(ICategoryService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<ApiResult<IEnumerable<CategoryDto>>>> GetAll()
    {
        var data = await _service.GetAllAsync();
        return Ok(new ApiResult<IEnumerable<CategoryDto>>(data));
    }

    [HttpPost]
    public async Task<ActionResult<ApiResult<CategoryDto>>> Create([FromBody] CategoryDto dto)
    {
        var newData = await _service.CreateAsync(dto);
        return Ok(new ApiResult<CategoryDto>(newData, "Category created.", HttpStatusCode.Created));
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<ApiResult<object>>> Update(int id, [FromBody] CategoryDto dto)
    {
        var success = await _service.UpdateAsync(id, dto);
        if (!success)
            return NotFound(new ApiResult<object>("Category not found.", HttpStatusCode.NotFound));
        return Ok(new ApiResult<object>(null, "Category updated.", HttpStatusCode.OK));
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult<ApiResult<object>>> Delete(int id)
    {
        var success = await _service.DeleteAsync(id);
        if (!success)
            return NotFound(new ApiResult<object>("Category not found.", HttpStatusCode.NotFound));
        return Ok(new ApiResult<object>(null, "Category deleted.", HttpStatusCode.OK));
    }
}