namespace CMS.API.Models.Entities
{
    public class ContentPage : BaseEntity
    {
        public string PageName { get; set; }
        public string ContentMarkdown { get; set; }
    }
}