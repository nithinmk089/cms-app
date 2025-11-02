using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CMS.API.Models.Models
{
    public class ProductCreateDto
    {
        [Required]
        [StringLength(255)]
        public string Name { get; set; }
        public string Tagline { get; set; }
        public string MarketingDescriptionMarkdown { get; set; }
        public string FeaturesList { get; set; }
        public string CodeCanyonUrl { get; set; }
        public string LiveDemoUrl { get; set; }
        public bool IsPublished { get; set; } = false;
        public string MetaTitle { get; set; }
        public string MetaDescription { get; set; }
    }
}
