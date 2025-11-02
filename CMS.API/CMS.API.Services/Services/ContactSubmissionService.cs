using AutoMapper;
using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using System.Threading.Tasks;

namespace CMS.API.Services.Services
{
    public class ContactSubmissionService : IContactSubmissionService
    {
        private readonly IContactSubmissionRepository _repository;
        private readonly IMapper _mapper;

        public ContactSubmissionService(IContactSubmissionRepository repository, IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<ContactSubmission> CreateAsync(ContactSubmissionDto dto)
        {
            var submission = _mapper.Map<ContactSubmission>(dto);
            submission.IsRead = false;
            submission.SubmittedDate = System.DateTime.UtcNow;
            var newId = await _repository.AddAsync(submission);
            submission.Id = newId;
            return submission;
        }

        public Task<bool> DeleteAsync(int id)
        {
            return _repository.DeleteAsync(id);
        }

        public Task<PagedResult<ContactSubmission>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            return _repository.GetAllAsync(pageNumber, pageSize, searchQuery);
        }

        public Task<ContactSubmission> GetByIdAsync(int id)
        {
            return _repository.GetByIdAsync(id);
        }

        public Task<bool> MarkAsReadAsync(int id)
        {
            return _repository.MarkAsReadAsync(id);
        }
    }
}