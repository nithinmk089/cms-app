﻿using AutoMapper;
using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using CMS.API.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Services
{
    public class ProductService : IProductService
    {
        private readonly IProductRepository _productRepository;
        private readonly IMapper _mapper;

        public ProductService(IProductRepository productRepository, IMapper mapper)
        {
            _productRepository = productRepository;
            _mapper = mapper;
        }

        public async Task<Product> CreateProductAsync(ProductCreateDto productDto)
        {
            var product = _mapper.Map<Product>(productDto);
            if (product == null)
                throw new InvalidOperationException("Mapping from ProductCreateDto to Product failed.");

            var newId = await _productRepository.AddAsync(product);
            product.Id = newId;
            return product;
        }

        public async Task<bool> DeleteProductAsync(int id)
        {
            return await _productRepository.DeleteAsync(id);
        }

        public Task<PagedResult<Product>> GetAllProductsAsync(int pageNumber, int pageSize, string searchQuery)
        {
            return _productRepository.GetAllAsync(pageNumber, pageSize, searchQuery);
        }

        public async Task<Product> GetProductByIdAsync(int id)
        {
            return await _productRepository.GetByIdAsync(id);
        }

        public async Task<IEnumerable<Product>> GetPublishedProductsAsync()
        {
            return await _productRepository.GetPublishedProductsAsync();
        }

        public async Task<bool> UpdateProductAsync(Product product)
        {
            if (product == null)
                throw new ArgumentNullException(nameof(product));

            return await _productRepository.UpdateAsync(product);
        }

        public Task<IEnumerable<Product>> GetAllProductsSimpleAsync()
        {
            return _productRepository.GetAllSimpleAsync();
        }

        public Task<IEnumerable<Product>> GetFeaturedProductsAsync()
        {
            return _productRepository.GetFeaturedProductsAsync();
        }

        public Task<IEnumerable<int>> GetPublishedProductIdsAsync()
        {
            return _productRepository.GetPublishedProductIdsAsync();
        }
    }
}