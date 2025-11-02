using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;

public interface IProductRepository : IGenericRepository<Product>
{
    Task<IEnumerable<Product>> GetPublishedProductsAsync();
    Task<IEnumerable<Product>> GetFeaturedProductsAsync();
    Task<PagedResult<Product>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
    Task<IEnumerable<Product>> GetAllSimpleAsync();
    Task<IEnumerable<int>> GetPublishedProductIdsAsync();
}