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
    createdDate: Date;
    modifiedDate: Date;
}