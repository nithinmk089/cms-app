﻿using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace CMS.API.Models.Models
{
    public class BlogArticleCreateDto
    {
        public string Title { get; set; }
        public string Slug { get; set; }
        public string ContentMarkdown { get; set; }
        public int? AuthorId { get; set; }
        public bool IsPublished { get; set; }
        public DateTime? PublishDate { get; set; }
        public string MetaTitle { get; set; }
        public string MetaDescription { get; set; }
        public List<int> CategoryIds { get; set; } = new List<int>();
    }
}