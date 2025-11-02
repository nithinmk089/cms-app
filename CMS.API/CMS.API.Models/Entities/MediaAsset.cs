namespace CMS.API.Models.Entities
{
    public class MediaAsset : BaseEntity
    {
        public string FileName { get; set; }
        public string Url { get; set; }
        public string AltText { get; set; }
    }
}