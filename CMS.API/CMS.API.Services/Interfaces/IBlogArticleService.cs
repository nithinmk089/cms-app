﻿using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Interfaces
{
    public interface IBlogArticleService
    {
        Task<PagedResult<BlogArticle>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
        Task<BlogArticle> GetByIdAsync(int id);
        Task<BlogArticle> GetBySlugAsync(string slug);
        Task<BlogArticle> CreateAsync(BlogArticleCreateDto articleDto);
        Task<bool> UpdateAsync(BlogArticle article, List<int> categoryIds);
        Task<bool> DeleteAsync(int id);
        Task<bool> IsSlugTakenAsync(string slug, int currentId);
        Task<PagedResult<BlogArticle>> GetPublishedArticlesAsync(int pageNumber, int pageSize);
        Task<IEnumerable<BlogArticleSlugDto>> GetPublishedSlugsAsync();
        Task<IEnumerable<BlogArticle>> GetPublishedArticlesByCategoryAsync(string categorySlug);
    }
}