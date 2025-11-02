using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CMS.API.Models.Models
{
    public class DashboardDto
    {
        public DashboardStatsDto Stats { get; set; }
        public IEnumerable<RecentItemDto> RecentDraftArticles { get; set; }
        public IEnumerable<RecentSubmissionDto> RecentSubmissions { get; set; }
    }
}
