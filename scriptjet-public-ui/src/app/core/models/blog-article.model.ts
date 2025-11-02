export interface BlogArticle {
  id: number;
  title: string;
  slug: string;
  contentMarkdown: string;
  authorId: number;
  publishDate: Date;
  isPublished: boolean;
  metaTitle: string;
  metaDescription: string;
  createdDate: Date;
}