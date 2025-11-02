using CMS.API.Models.Entities;
using CMS.API.Models.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CMS.API.Data.Interfaces
{
    public interface IContentPageRepository : IGenericRepository<ContentPage>
    {
        Task<PagedResult<ContentPage>> GetAllAsync(int pageNumber, int pageSize, string searchQuery);
        Task<ContentPage> GetByNameAsync(string pageName);
        Task<IEnumerable<string>> GetAllPageNamesAsync();
    }
}
