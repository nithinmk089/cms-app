﻿using AutoMapper;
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
    public class ProductsController : ControllerBase
    {
        private readonly IProductService _productService;
        private readonly IMapper _mapper;

        public ProductsController(IProductService productService, IMapper mapper)
        {
            _productService = productService;
            _mapper = mapper;
        }

        [HttpGet("published")]
        public async Task<ActionResult<ApiResult<IEnumerable<Product>>>> GetPublishedProducts()
        {
            var products = await _productService.GetPublishedProductsAsync();
            return Ok(new ApiResult<IEnumerable<Product>>(products));
        }

        [HttpGet]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<PagedResult<Product>>>> GetAllProducts([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10, [FromQuery] string searchQuery = null)
        {
            var products = await _productService.GetAllProductsAsync(pageNumber, pageSize, searchQuery);
            return Ok(new ApiResult<PagedResult<Product>>(products));
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<Product>>> GetProductById(int id)
        {
            var product = await _productService.GetProductByIdAsync(id);
            if (product == null)
                return NotFound(new ApiResult<Product>("Product not found.", HttpStatusCode.NotFound));

            return Ok(new ApiResult<Product>(product));
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        [ProducesResponseType(typeof(ApiResult<Product>), 201)]
        [ProducesResponseType(typeof(ApiResult<object>), 400)]
        public async Task<ActionResult<ApiResult<Product>>> CreateProduct([FromBody] ProductCreateDto productDto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new ApiResult<Product>("Invalid model state.", HttpStatusCode.BadRequest));
            }

            var newProduct = await _productService.CreateProductAsync(productDto);
            var result = new ApiResult<Product>(newProduct, "Product created successfully.", HttpStatusCode.Created);

            return CreatedAtAction(nameof(GetProductById), new { id = newProduct.Id }, result);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<ApiResult<Product>>> UpdateProduct(int id, [FromBody] Product product)
        {
            if (id != product.Id)
                return BadRequest(new ApiResult<Product>("Product ID mismatch.", HttpStatusCode.BadRequest));

            var success = await _productService.UpdateProductAsync(product);
            if (!success)
                return NotFound(new ApiResult<Product>("Product not found or update failed.", HttpStatusCode.NotFound));

            var updatedProduct = await _productService.GetProductByIdAsync(id);
            return Ok(new ApiResult<Product>(updatedProduct, "Product updated successfully.", HttpStatusCode.OK));
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<ApiResult<object>>> DeleteProduct(int id)
        {
            var success = await _productService.DeleteProductAsync(id);
            if (!success)
                return NotFound(new ApiResult<object>("Product not found.", HttpStatusCode.NotFound));

            return Ok(new ApiResult<object>("Product deleted successfully.", HttpStatusCode.OK));
        }

        [HttpGet("simple-list")]
        [Authorize(Roles = "Admin,ContentEditor")]
        public async Task<ActionResult<ApiResult<IEnumerable<Product>>>> GetAllSimple()
        {
            var products = await _productService.GetAllProductsSimpleAsync();
            return Ok(new ApiResult<IEnumerable<Product>>(products));
        }
    }
}