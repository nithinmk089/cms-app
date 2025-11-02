export interface ReleaseNote {
  id: number;
  productId: number;
  version: string;
  notesMarkdown: string;
  releaseDate: Date;
  isPublished: boolean;
}