import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { Observable, map } from 'rxjs';
import { BlogArticle } from '../models/blog-article.model';
import { PagedResult } from '../models/api-response.model';
import { HttpParams } from '@angular/common/http';
import { Category } from '../models/category.model';


@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private api = inject(ApiService);

  getPublishedArticles(pageNumber: number, pageSize: number): Observable<PagedResult<BlogArticle>> {
    const params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());
    return this.api.get<PagedResult<BlogArticle>>('/PublicData/blog-articles', params).pipe(map(res => res.data));
  }
  
  getArticleBySlug(slug: string): Observable<BlogArticle> {
    return this.api.get<BlogArticle>(`/PublicData/blog-articles/${slug}`).pipe(map(res => res.data));
  }

  getArticlesByCategory(slug: string): Observable<BlogArticle[]> {
    return this.api.get<BlogArticle[]>(`/PublicData/blog-articles/category/${slug}`).pipe(map(res => res.data));
  }
  
  getAllCategories(): Observable<Category[]> {
    return this.api.get<Category[]>('/PublicData/categories').pipe(map(res => res.data));
  }
}