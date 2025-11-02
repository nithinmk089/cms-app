namespace CMS.API.Models.Entities
{
    public class Product : BaseEntity
    {
        public string Name { get; set; }
        public string Tagline { get; set; }
        public string MarketingDescriptionMarkdown { get; set; }
        public string FeaturesList { get; set; } // Storing as JSON string
        public string CodeCanyonUrl { get; set; }
        public string LiveDemoUrl { get; set; }
        public bool IsPublished { get; set; }
        public string MetaTitle { get; set; }
        public string MetaDescription { get; set; }
    }
}