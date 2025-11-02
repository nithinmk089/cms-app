import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MediaAsset } from '../models/media-asset.model';

@Injectable({ providedIn: 'root' })
export class MediaAssetService {
  private apiUrl = `${environment.apiUrl}/mediaassets`;
  private getAuthHeaders = () => new HttpHeaders({ 'Authorization': `Bearer ${localStorage.getItem('scriptjet_token')}` });

  constructor(private http: HttpClient) { }

  getAssets(pageNumber: number, pageSize: number, searchQuery?: string): Observable<any> {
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
  createAsset(asset: MediaAsset): Observable<any> { return this.http.post(this.apiUrl, asset, { headers: this.getAuthHeaders() }); }
  updateAsset(id: number, asset: MediaAsset): Observable<any> { return this.http.put(`${this.apiUrl}/${id}`, asset, { headers: this.getAuthHeaders() }); }
  deleteAsset(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() }); }
}