using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Net;
using System.Threading.Tasks;

namespace CMS.API.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    [Authorize(Roles = "Admin,ContentEditor")]
    public class ContactSubmissionsController : ControllerBase
    {
        private readonly IContactSubmissionService _service;

        public ContactSubmissionsController(IContactSubmissionService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResult<PagedResult<ContactSubmission>>>> GetAll(
            [FromQuery] int pageNumber = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] string searchQuery = null)
        {
            var data = await _service.GetAllAsync(pageNumber, pageSize, searchQuery);
            return Ok(new ApiResult<PagedResult<ContactSubmission>>(data));
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResult<ContactSubmission>>> GetById(int id)
        {
            var data = await _service.GetByIdAsync(id);
            if (data == null)
                return NotFound(new ApiResult<ContactSubmission>("Submission not found.", HttpStatusCode.NotFound));

            if (!data.IsRead)
            {
                await _service.MarkAsReadAsync(id);
                data.IsRead = true;
            }

            return Ok(new ApiResult<ContactSubmission>(data));
        }

        [HttpPut("{id}/read")]
        public async Task<ActionResult<ApiResult<object>>> MarkAsRead(int id)
        {
            var success = await _service.MarkAsReadAsync(id);
            if (!success)
                return NotFound(new ApiResult<object>("Submission not found.", HttpStatusCode.NotFound));

            return Ok(new ApiResult<object>(null, "Submission marked as read.", HttpStatusCode.OK));
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<ApiResult<object>>> Delete(int id)
        {
            var success = await _service.DeleteAsync(id);
            if (!success)
                return NotFound(new ApiResult<object>("Submission not found.", HttpStatusCode.NotFound));

            return Ok(new ApiResult<object>("Submission deleted.", HttpStatusCode.OK));
        }
    }
}