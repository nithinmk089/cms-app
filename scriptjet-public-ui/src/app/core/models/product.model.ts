export interface Product {
  id: number;
  name: string;
  tagline: string;
  marketingDescriptionMarkdown: string;
  featuresList: string;
  codeCanyonUrl: string;
  liveDemoUrl: string;
  isPublished: boolean;
  metaTitle: string;
  metaDescription: string;
}

export interface ProductSimple {
  id: number;
  name: string;
}