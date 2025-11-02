import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from './api.service';
import { Product } from '../models/product.model';
import { ApiResult } from '../models/api-response.model';
import { ReleaseNote } from '../models/release-note.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private api = inject(ApiService);

  getFeaturedProducts(): Observable<Product[]> {
    return this.api.get<Product[]>('/PublicData/featured-products').pipe(map(res => res.data));
  }

  getPublishedProducts(): Observable<Product[]> {
    return this.api.get<Product[]>('/PublicData/published-products').pipe(map(res => res.data));
  }

  getProductById(id: number): Observable<Product> {
    return this.api.get<Product>(`/PublicData/products/${id}`).pipe(map(res => res.data));
  }

  getReleaseNotesForProduct(productId: number): Observable<ReleaseNote[]> {
    return this.api.get<ReleaseNote[]>(`/PublicData/products/${productId}/releasenotes`).pipe(map(res => res.data));
  }
}