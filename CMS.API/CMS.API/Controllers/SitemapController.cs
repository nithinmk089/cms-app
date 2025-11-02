using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CMS.API.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public class SitemapController : ControllerBase
    {
        private readonly IProductService _productService;
        private readonly IBlogArticleService _blogArticleService;
        private readonly IContentPageService _contentPageService;

        public SitemapController(
            IProductService productService,
            IBlogArticleService blogArticleService,
            IContentPageService contentPageService)
        {
            _productService = productService;
            _blogArticleService = blogArticleService;
            _contentPageService = contentPageService;
        }

        [HttpGet("urls")]
        public async Task<ActionResult<ApiResult<IEnumerable<SitemapUrlDto>>>> GetSitemapUrls()
        {
            var urls = new List<SitemapUrlDto>();

            urls.Add(new SitemapUrlDto { Loc = "/" });
            urls.Add(new SitemapUrlDto { Loc = "/products" });
            urls.Add(new SitemapUrlDto { Loc = "/blog" });
            urls.Add(new SitemapUrlDto { Loc = "/release-notes" });
            urls.Add(new SitemapUrlDto { Loc = "/faqs" });
            urls.Add(new SitemapUrlDto { Loc = "/contact" });

            var productIds = await _productService.GetPublishedProductIdsAsync();
            urls.AddRange(productIds.Select(id => new SitemapUrlDto { Loc = $"/products/{id}" }));

            var blogSlugs = await _blogArticleService.GetPublishedSlugsAsync();
            urls.AddRange(blogSlugs.Select(dto => new SitemapUrlDto { Loc = $"/blog/{dto.Slug}" }));

            var pageNames = await _contentPageService.GetAllPageNamesAsync();
            urls.AddRange(pageNames.Select(name => new SitemapUrlDto { Loc = $"/{GenerateSlugFromPageName(name)}" }));

            return Ok(new ApiResult<IEnumerable<SitemapUrlDto>>(urls));
        }

        private string GenerateSlugFromPageName(string pageName)
        {
            if (string.IsNullOrEmpty(pageName))
                return string.Empty;

            return System.Text.RegularExpressions.Regex.Replace(pageName, "(?<!^)([A-Z])", "-$1").ToLower();
        }
    }
}