﻿using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CMS.API.Services.Interfaces
{
    public interface IProductService
    {
        Task<PagedResult<Product>> GetAllProductsAsync(int pageNumber, int pageSize, string searchQuery);
        Task<IEnumerable<Product>> GetPublishedProductsAsync();
        Task<Product> GetProductByIdAsync(int id);
        Task<Product> CreateProductAsync(ProductCreateDto productDto);
        Task<bool> UpdateProductAsync(Product product);
        Task<bool> DeleteProductAsync(int id);
        Task<IEnumerable<Product>> GetAllProductsSimpleAsync();
        Task<IEnumerable<Product>> GetFeaturedProductsAsync();
        Task<IEnumerable<int>> GetPublishedProductIdsAsync();
    }
}