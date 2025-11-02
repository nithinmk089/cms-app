using AutoMapper;
using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Services
{
    public class CategoryService : ICategoryService
    {
        private readonly ICategoryRepository _repository;
        private readonly IMapper _mapper;

        public CategoryService(ICategoryRepository repository, IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<CategoryDto>> GetAllAsync()
        {
            var categories = await _repository.GetAllAsync();
            return _mapper.Map<IEnumerable<CategoryDto>>(categories);
        }

        public async Task<CategoryDto> CreateAsync(CategoryDto dto)
        {
            var category = _mapper.Map<Category>(dto);
            var newId = await _repository.AddAsync(category);
            var newCategory = await _repository.GetByIdAsync(newId);
            return _mapper.Map<CategoryDto>(newCategory);
        }

        public async Task<bool> UpdateAsync(int id, CategoryDto dto)
        {
            var category = _mapper.Map<Category>(dto);
            category.Id = id;
            return await _repository.UpdateAsync(category);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            return await _repository.DeleteAsync(id);
        }
    }
}