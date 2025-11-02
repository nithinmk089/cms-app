export interface Testimonial {
  id: number;
  productId: number | null;
  customerName: string;
  quote: string;
  isFeatured: boolean;
}