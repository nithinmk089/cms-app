using System;
using System.ComponentModel.DataAnnotations;

namespace CMS.API.Models.Models
{
    public class ReleaseNoteCreateDto
    {
        public int ProductId { get; set; }
        public string Version { get; set; }
        public string NotesMarkdown { get; set; }
        public DateTime ReleaseDate { get; set; }
        public bool IsPublished { get; set; }
    }
}