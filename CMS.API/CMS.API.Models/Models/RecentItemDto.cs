using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CMS.API.Models.Models
{
    public class RecentItemDto
    {
        public int Id { get; set; }
        public string Title { get; set; } // For articles
        public DateTime Date { get; set; }
    }
}
