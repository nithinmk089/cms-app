import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = `${environment.apiUrl}/users`;
  private getAuthHeaders = () => new HttpHeaders({ 'Authorization': `Bearer ${localStorage.getItem('scriptjet_token')}` });

  constructor(private http: HttpClient) { }

  getUsers(pageNumber: number, pageSize: number, searchQuery?: string): Observable<any> {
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
  createUser(user: any): Observable<any> { return this.http.post(this.apiUrl, user, { headers: this.getAuthHeaders() }); }
  updateUser(id: number, user: any): Observable<any> { return this.http.put(`${this.apiUrl}/${id}`, user, { headers: this.getAuthHeaders() }); }
  deleteUser(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() }); }
  resetPassword(id: number, newPassword: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/${id}/reset-password`, { newPassword }, { headers: this.getAuthHeaders() });
  }
}