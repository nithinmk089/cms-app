using System.ComponentModel.DataAnnotations;

namespace CMS.API.Models.Models
{
    public class ContentPageCreateDto
    {
        public string PageName { get; set; }
        public string ContentMarkdown { get; set; }
    }
}