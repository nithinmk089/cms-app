import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ContentPage } from '../models/content-page.model';

@Injectable({ providedIn: 'root' })
export class ContentPageService {
  private apiUrl = `${environment.apiUrl}/contentpages`;
  private getAuthHeaders = () => new HttpHeaders({ 'Authorization': `Bearer ${localStorage.getItem('scriptjet_token')}` });

  constructor(private http: HttpClient) { }

  getPages(pageNumber: number, pageSize: number, searchQuery?: string): Observable<any> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());

    if (searchQuery) {
      params = params.set('searchQuery', searchQuery);
    }

    return this.http.get(this.apiUrl, {
      headers: this.getAuthHeaders(),
      params: params
    });
  }
  createPage(page: ContentPage): Observable<any> { return this.http.post(this.apiUrl, page, { headers: this.getAuthHeaders() }); }
  updatePage(id: number, page: ContentPage): Observable<any> { return this.http.put(`${this.apiUrl}/${id}`, page, { headers: this.getAuthHeaders() }); }
  deletePage(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() }); }
}