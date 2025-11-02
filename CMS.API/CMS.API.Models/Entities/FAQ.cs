namespace CMS.API.Models.Entities
{
    public class FAQ : BaseEntity
    {
        public string Question { get; set; }
        public string AnswerMarkdown { get; set; }
        public string Category { get; set; }
    }
}