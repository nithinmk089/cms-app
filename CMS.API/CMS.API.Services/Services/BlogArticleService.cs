﻿using AutoMapper;
using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CMS.API.Services.Services
{
    public class BlogArticleService : IBlogArticleService
    {
        private readonly IBlogArticleRepository _repo;
        private readonly ICategoryRepository _categoryRepo;
        private readonly IMapper _mapper;

        public BlogArticleService(IBlogArticleRepository repo, ICategoryRepository categoryRepo, IMapper mapper)
        {
            _repo = repo;
            _categoryRepo = categoryRepo;
            _mapper = mapper;
        }

        public async Task<BlogArticle> CreateAsync(BlogArticleCreateDto articleDto)
        {
            var entity = _mapper.Map<BlogArticle>(articleDto);
            var newId = await _repo.AddAsync(entity);

            if (articleDto.CategoryIds != null && articleDto.CategoryIds.Any())
            {
                foreach (var catId in articleDto.CategoryIds)
                {
                    await _categoryRepo.AddToArticleAsync(newId, catId);
                }
            }

            entity.Id = newId;
            return entity;
        }

        public async Task<bool> UpdateAsync(BlogArticle entity, List<int> categoryIds)
        {
            var success = await _repo.UpdateAsync(entity);
            if (!success) return false;

            await _categoryRepo.ClearFromArticleAsync(entity.Id);
            if (categoryIds != null && categoryIds.Any())
            {
                foreach (var catId in categoryIds)
                {
                    await _categoryRepo.AddToArticleAsync(entity.Id, catId);
                }
            }
            return true;
        }

        public async Task<bool> DeleteAsync(int id) => await _repo.DeleteAsync(id);

        public async Task<PagedResult<BlogArticle>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            var pagedResult = await _repo.GetAllAsync(pageNumber, pageSize, searchQuery);
            foreach (var article in pagedResult.Items)
            {
                var categories = await _categoryRepo.GetByArticleIdAsync(article.Id);
                article.Categories = categories.ToList();
            }
            return pagedResult;
        }

        public async Task<BlogArticle> GetByIdAsync(int id)
        {
            var article = await _repo.GetByIdAsync(id);
            if (article != null)
            {
                var categories = await _categoryRepo.GetByArticleIdAsync(id);
                article.Categories = categories.ToList();
            }
            return article;
        }

        public Task<BlogArticle> GetBySlugAsync(string slug)
        {
            return _repo.GetBySlugAsync(slug);
        }

        public Task<bool> IsSlugTakenAsync(string slug, int currentId)
        {
            return _repo.IsSlugTakenAsync(slug, currentId);
        }

        public async Task<PagedResult<BlogArticle>> GetPublishedArticlesAsync(int pageNumber, int pageSize)
        {
            var pagedResult = await _repo.GetAllPublishedAsync(pageNumber, pageSize);
            foreach (var article in pagedResult.Items)
            {
                var categories = await _categoryRepo.GetByArticleIdAsync(article.Id);
                article.Categories = categories.ToList();
            }
            return pagedResult;
        }

        public Task<IEnumerable<BlogArticleSlugDto>> GetPublishedSlugsAsync()
        {
            return _repo.GetPublishedSlugsAsync();
        }

        public async Task<IEnumerable<BlogArticle>> GetPublishedArticlesByCategoryAsync(string categorySlug)
        {
            var articles = await _repo.GetAllPublishedByCategoryAsync(categorySlug);
            foreach (var article in articles)
            {
                var categories = await _categoryRepo.GetByArticleIdAsync(article.Id);
                article.Categories = categories.ToList();
            }
            return articles;
        }
    }
}