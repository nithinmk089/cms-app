using Dapper;
using Microsoft.Extensions.Configuration;
using CMS.API.Data.Interfaces;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Threading.Tasks;

namespace CMS.API.Data.Repositories
{
    public class TestimonialRepository : DapperRepositoryBase, ITestimonialRepository
    {
        public TestimonialRepository(IConfiguration configuration) : base(configuration) { }

        public async Task<int> AddAsync(Testimonial entity)
        {
            using var connection = CreateConnection();
            var parameters = new
            {
                p_ProductId = entity.ProductId,
                p_CustomerName = entity.CustomerName,
                p_Quote = entity.Quote,
                p_IsFeatured = entity.IsFeatured
            };
            return await connection.ExecuteScalarAsync<int>("sp_Testimonial_Create", parameters, commandType: CommandType.StoredProcedure);
        }

        public async Task<bool> UpdateAsync(Testimonial entity)
        {
            using var connection = CreateConnection();
            var parameters = new
            {
                p_Id = entity.Id,
                p_ProductId = entity.ProductId,
                p_CustomerName = entity.CustomerName,
                p_Quote = entity.Quote,
                p_IsFeatured = entity.IsFeatured
            };
            var rowsAffected = await connection.ExecuteAsync("sp_Testimonial_Update", parameters, commandType: CommandType.StoredProcedure);
            return rowsAffected > 0;
        }
        public async Task<PagedResult<Testimonial>> GetAllAsync(int pageNumber, int pageSize, string searchQuery)
        {
            using var connection = CreateConnection();
            var parameters = new { p_PageNumber = pageNumber, p_PageSize = pageSize, p_SearchQuery = searchQuery };
            using var multi = await connection.QueryMultipleAsync("sp_Testimonial_GetAll", parameters, commandType: CommandType.StoredProcedure);

            var totalCount = await multi.ReadSingleAsync<int>();
            var items = (await multi.ReadAsync<Testimonial>()).ToList();
            return new PagedResult<Testimonial> { Items = items, TotalCount = totalCount, PageNumber = pageNumber, PageSize = pageSize };
        }

        public async Task<bool> DeleteAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.ExecuteAsync("sp_Testimonial_Delete", new { p_Id = id }, commandType: CommandType.StoredProcedure) > 0;
        }

        public async Task<Testimonial> GetByIdAsync(int id)
        {
            using var connection = CreateConnection();
            return await connection.QuerySingleOrDefaultAsync<Testimonial>("sp_Testimonial_GetById", new { p_Id = id }, commandType: CommandType.StoredProcedure);
        }
        public async Task<IEnumerable<Testimonial>> GetFeaturedAsync()
        {
            using var connection = CreateConnection();
            return await connection.QueryAsync<Testimonial>(
                "sp_Testimonial_GetFeatured", commandType: CommandType.StoredProcedure);
        }
    }
}