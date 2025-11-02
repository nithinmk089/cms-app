﻿using System;
using System.Collections.Generic;

namespace CMS.API.Models.Entities
{
    public class BlogArticle : BaseEntity
    {
        public string Title { get; set; }
        public string Slug { get; set; }
        public string ContentMarkdown { get; set; }
        public int? AuthorId { get; set; }
        public DateTime? PublishDate { get; set; }
        public bool IsPublished { get; set; }
        public string MetaTitle { get; set; }
        public string MetaDescription { get; set; }
        public List<Category> Categories { get; set; } = new List<Category>();
    }
}