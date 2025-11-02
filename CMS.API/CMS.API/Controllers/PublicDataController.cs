﻿using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Net;
using System.Threading.Tasks;

namespace CMS.API.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public class PublicDataController : ControllerBase
    {
        private readonly IProductService _productService;
        private readonly IBlogArticleService _blogArticleService;
        private readonly ITestimonialService _testimonialService;
        private readonly IFAQService _faqService;
        private readonly IReleaseNoteService _releaseNoteService;
        private readonly IContentPageService _contentPageService;
        private readonly IContactSubmissionService _contactSubmissionService;
        private readonly ICategoryService _categoryService;

        public PublicDataController(
            IProductService productService,
            IBlogArticleService blogArticleService,
            ITestimonialService testimonialService,
            IFAQService faqService,
            IReleaseNoteService releaseNoteService,
            IContentPageService contentPageService,
            IContactSubmissionService contactSubmissionService,
            ICategoryService categoryService)
        {
            _productService = productService;
            _blogArticleService = blogArticleService;
            _testimonialService = testimonialService;
            _faqService = faqService;
            _releaseNoteService = releaseNoteService;
            _contentPageService = contentPageService;
            _contactSubmissionService = contactSubmissionService;
            _categoryService = categoryService;
        }

        [HttpGet("categories")]
        public async Task<ActionResult<ApiResult<IEnumerable<CategoryDto>>>> GetPublicCategories()
        {
            var data = await _categoryService.GetAllAsync();
            return Ok(new ApiResult<IEnumerable<CategoryDto>>(data));
        }

        [HttpGet("published-products")]
        public async Task<ActionResult<ApiResult<IEnumerable<Product>>>> GetPublishedProducts()
        {
            var data = await _productService.GetPublishedProductsAsync();
            return Ok(new ApiResult<IEnumerable<Product>>(data));
        }

        [HttpGet("featured-products")]
        public async Task<ActionResult<ApiResult<IEnumerable<Product>>>> GetFeaturedProducts()
        {
            var data = await _productService.GetFeaturedProductsAsync();
            return Ok(new ApiResult<IEnumerable<Product>>(data));
        }

        [HttpGet("featured-testimonials")]
        public async Task<ActionResult<ApiResult<IEnumerable<Testimonial>>>> GetFeaturedTestimonials()
        {
            var data = await _testimonialService.GetFeaturedAsync();
            return Ok(new ApiResult<IEnumerable<Testimonial>>(data));
        }

        [HttpGet("blog-articles")]
        public async Task<ActionResult<ApiResult<PagedResult<BlogArticle>>>> GetPublishedArticles([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10)
        {
            var data = await _blogArticleService.GetPublishedArticlesAsync(pageNumber, pageSize);
            return Ok(new ApiResult<PagedResult<BlogArticle>>(data));
        }

        [HttpGet("blog-articles/category/{slug}")]
        public async Task<ActionResult<ApiResult<IEnumerable<BlogArticle>>>> GetArticlesByCategory(string slug)
        {
            var data = await _blogArticleService.GetPublishedArticlesByCategoryAsync(slug);
            return Ok(new ApiResult<IEnumerable<BlogArticle>>(data));
        }

        [HttpGet("blog-articles/{slug}")]
        public async Task<ActionResult<ApiResult<BlogArticle>>> GetArticleBySlug(string slug)
        {
            var data = await _blogArticleService.GetBySlugAsync(slug);
            if (data == null || !data.IsPublished)
                return NotFound(new ApiResult<object>("Article not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<BlogArticle>(data));
        }

        [HttpGet("products/{id}")]
        public async Task<ActionResult<ApiResult<Product>>> GetProductById(int id)
        {
            var data = await _productService.GetProductByIdAsync(id);
            if (data == null || !data.IsPublished)
                return NotFound(new ApiResult<object>("Product not found.", HttpStatusCode.NotFound));
            return Ok(new ApiResult<Product>(data));
        }

        [HttpGet("products/{productId}/releasenotes")]
        public async Task<ActionResult<ApiResult<IEnumerable<ReleaseNote>>>> GetReleaseNotesForProduct(int productId)
        {
            var data = await _releaseNoteService.GetPublishedByProductIdAsync(productId);
            return Ok(new ApiResult<IEnumerable<ReleaseNote>>(data));
        }

        [HttpGet("faqs")]
        public async Task<ActionResult<ApiResult<IEnumerable<FAQ>>>> GetAllFaqs()
        {
            var data = await _faqService.GetAllPublicAsync();
            return Ok(new ApiResult<IEnumerable<FAQ>>(data));
        }

        [HttpGet("release-notes")]
        public async Task<ActionResult<ApiResult<IEnumerable<ReleaseNote>>>> GetAllReleaseNotes()
        {
            var data = await _releaseNoteService.GetAllPublicAsync();
            return Ok(new ApiResult<IEnumerable<ReleaseNote>>(data));
        }

        [HttpPost("contact")]
        public async Task<ActionResult<ApiResult<object>>> SubmitContactForm([FromBody] ContactSubmissionDto submission)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new ApiResult<object>("Invalid submission data.", HttpStatusCode.BadRequest));
            }
            await _contactSubmissionService.CreateAsync(submission);
            return Ok(new ApiResult<object>(null, "Message sent successfully.", HttpStatusCode.OK));
        }

        [HttpGet("published-articles-slugs")]
        public async Task<ActionResult<ApiResult<IEnumerable<BlogArticleSlugDto>>>> GetPublishedArticleSlugs()
        {
            var data = await _blogArticleService.GetPublishedSlugsAsync();
            return Ok(new ApiResult<IEnumerable<BlogArticleSlugDto>>(data));
        }

        [HttpGet("content-pages/{pageName}")]
        public async Task<ActionResult<ApiResult<ContentPage>>> GetContentPageByName(string pageName)
        {
            var data = await _contentPageService.GetByNameAsync(pageName);
            if (data == null)
            {
                return NotFound(new ApiResult<object>("Page not found.", HttpStatusCode.NotFound));
            }
            return Ok(new ApiResult<ContentPage>(data));
        }
        [HttpGet("footer-links")]
        public async Task<ActionResult<ApiResult<IEnumerable<string>>>> GetFooterLinks()
        {
            var data = await _contentPageService.GetAllPageNamesAsync();
            return Ok(new ApiResult<IEnumerable<string>>(data));
        }
    }
}