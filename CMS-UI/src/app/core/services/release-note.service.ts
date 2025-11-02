import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ReleaseNote } from '../models/release-note.model';

@Injectable({ providedIn: 'root' })
export class ReleaseNoteService {
  private apiUrl = `${environment.apiUrl}/releasenotes`;
  private getAuthHeaders = () => new HttpHeaders({ 'Authorization': `Bearer ${localStorage.getItem('scriptjet_token')}` });

  constructor(private http: HttpClient) { }

  getNotes(pageNumber: number, pageSize: number, searchQuery?: string): Observable<any> {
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
  createNote(note: ReleaseNote): Observable<any> { return this.http.post(this.apiUrl, note, { headers: this.getAuthHeaders() }); }
  updateNote(id: number, note: ReleaseNote): Observable<any> { return this.http.put(`${this.apiUrl}/${id}`, note, { headers: this.getAuthHeaders() }); }
  deleteNote(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() }); }
}