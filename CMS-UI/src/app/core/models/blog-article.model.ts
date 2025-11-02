export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface BlogArticle {
  id: number;
  title: string;
  slug: string;
  contentMarkdown: string;
  authorId: number;
  isPublished: boolean;
  publishDate?: Date;
  metaTitle?: string;
  metaDescription?: string;
  categories?: Category[];
}