import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { FAQ } from '../models/faq.model';

@Injectable({
  providedIn: 'root'
})
export class FaqService {
  private apiUrl = `${environment.apiUrl}/faqs`;

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('scriptjet_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  getFaqs(pageNumber: number, pageSize: number, searchQuery?: string): Observable<any> {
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

  createFaq(faq: FAQ): Observable<any> {
    return this.http.post(this.apiUrl, faq, { headers: this.getAuthHeaders() });
  }

  updateFaq(id: number, faq: FAQ): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, faq, { headers: this.getAuthHeaders() });
  }

  deleteFaq(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() });
  }
}