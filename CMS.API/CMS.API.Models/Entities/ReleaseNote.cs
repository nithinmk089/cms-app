using System;

namespace CMS.API.Models.Entities
{
    public class ReleaseNote : BaseEntity
    {
        public int ProductId { get; set; }
        public string Version { get; set; }
        public string NotesMarkdown { get; set; }
        public DateTime ReleaseDate { get; set; }
        public bool IsPublished { get; set; }
    }
}