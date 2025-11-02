import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Testimonial } from '../models/testimonial.model';

@Injectable({ providedIn: 'root' })
export class TestimonialService {
  private apiUrl = `${environment.apiUrl}/testimonials`;
  private getAuthHeaders = () => new HttpHeaders({ 'Authorization': `Bearer ${localStorage.getItem('scriptjet_token')}` });

  constructor(private http: HttpClient) { }

  getTestimonials(pageNumber: number, pageSize: number, searchQuery?: string): Observable<any> {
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
  createTestimonial(testimonial: Testimonial): Observable<any> { return this.http.post(this.apiUrl, testimonial, { headers: this.getAuthHeaders() }); }
  updateTestimonial(id: number, testimonial: Testimonial): Observable<any> { return this.http.put(`${this.apiUrl}/${id}`, testimonial, { headers: this.getAuthHeaders() }); }
  deleteTestimonial(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() }); }
}