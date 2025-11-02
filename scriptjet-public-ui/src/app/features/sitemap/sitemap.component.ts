import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SitemapService, SitemapUrl } from '../../core/services/sitemap.service';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-sitemap',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sitemap.component.html',
  styleUrl: './sitemap.component.scss'
})
export class SitemapComponent implements OnInit {
  private sitemapService = inject(SitemapService);

  sitemapXml$!: Observable<string>;
  baseUrl = environment.baseUrl;

  ngOnInit(): void {
    this.sitemapXml$ = this.sitemapService.getSitemapUrls().pipe(
      map(urls => this.generateXml(urls))
    );
  }

  private generateXml(urls: SitemapUrl[]): string {
    const urlEntries = urls
      .map(url => `
  <url>
    <loc>${this.baseUrl}${url.loc}</loc>
  </url>`)
      .join('');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlEntries}
</urlset>`;
  }
}