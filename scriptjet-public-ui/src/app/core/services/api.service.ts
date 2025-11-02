import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResult } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  get<T>(path: string, params: HttpParams = new HttpParams()): Observable<ApiResult<T>> {
    return this.http.get<ApiResult<T>>(`${this.apiUrl}${path}`, { params });
  }

  post<T>(path: string, body: object = {}): Observable<ApiResult<T>> {
    return this.http.post<ApiResult<T>>(`${this.apiUrl}${path}`, body);
  }
}