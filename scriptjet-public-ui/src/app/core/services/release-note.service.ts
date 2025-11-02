import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { Observable, map } from 'rxjs';
import { ReleaseNote } from '../models/release-note.model';

@Injectable({
  providedIn: 'root'
})
export class ReleaseNoteService {
  private api = inject(ApiService);

  getAllPublishedNotes(): Observable<ReleaseNote[]> {
    return this.api.get<ReleaseNote[]>('/PublicData/release-notes').pipe(map(res => res.data));
  }
}