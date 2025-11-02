using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CMS.API.Models.Models
{
    public class RecentSubmissionDto
    {
        public int Id { get; set; }
        public string Name { get; set; } // From contact form
        public string Subject { get; set; }
        public DateTime Date { get; set; }
    }
}
