using System.ComponentModel.DataAnnotations;

namespace CMS.API.Models.Models
{
    public class MediaAssetCreateDto
    {
        public string FileName { get; set; }
        public string Url { get; set; }
        public string AltText { get; set; }
    }
}