import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { Observable, map, shareReplay } from 'rxjs';
import { ContentPage } from '../models/content-page.model';

@Injectable({
  providedIn: 'root'
})
export class ContentPageService {
  private api = inject(ApiService);
  private footerLinksCache$: Observable<string[]> | undefined;

  getPageByName(pageName: string): Observable<ContentPage> {
    return this.api.get<ContentPage>(`/PublicData/content-pages/${pageName}`).pipe(map(res => res.data));
  }

  getFooterLinks(): Observable<string[]> {
    if (!this.footerLinksCache$) {
      this.footerLinksCache$ = this.api.get<string[]>('/PublicData/footer-links').pipe(
        map(res => res.data),
        shareReplay(1)
      );
    }
    return this.footerLinksCache$;
  }
}