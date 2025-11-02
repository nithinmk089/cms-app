using System.ComponentModel.DataAnnotations;

namespace CMS.API.Models.Models
{
    public class FaqCreateDto
    {
        public string Question { get; set; }
        public string AnswerMarkdown { get; set; }
        public string Category { get; set; }
    }
}