import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { Observable, map } from 'rxjs';

export interface SitemapUrl {
  loc: string;
}

@Injectable({
  providedIn: 'root'
})
export class SitemapService {
  private api = inject(ApiService);

  getSitemapUrls(): Observable<SitemapUrl[]> {
    return this.api.get<SitemapUrl[]>('/Sitemap/urls').pipe(map(res => res.data));
  }
}