import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = `${environment.apiUrl}/dashboard`;
  private getAuthHeaders = () => new HttpHeaders({ 'Authorization': `Bearer ${localStorage.getItem('scriptjet_token')}` });

  constructor(private http: HttpClient) { }

  getDashboardData(): Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getAuthHeaders() });
  }
}