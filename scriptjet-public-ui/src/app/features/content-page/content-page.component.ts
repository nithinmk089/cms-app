import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, switchMap, map, catchError, of } from 'rxjs';
import { ContentPage } from '../../core/models/content-page.model';
import { ContentPageService } from '../../core/services/content-page.service';
import { MarkdownViewComponent } from '../../shared/components/markdown-view/markdown-view.component';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-content-page',
  standalone: true,
  imports: [CommonModule, MarkdownViewComponent],
  templateUrl: './content-page.component.html',
  styleUrl: './content-page.component.scss'
})
export class ContentPageComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private contentPageService = inject(ContentPageService);
  private titleService = inject(Title);
  private metaService = inject(Meta);

  page$!: Observable<ContentPage | null>;

  ngOnInit(): void {
    this.page$ = this.route.paramMap.pipe(
      map(params => params.get('pageSlug')),
      switchMap(slug => {
        if (!slug) {
          this.router.navigate(['/']);
          return of(null);
        }

        const pageName = this.getApiPageName(slug);
        
        return this.contentPageService.getPageByName(pageName).pipe(
          catchError(error => {
            console.error(`Content page '${pageName}' not found for slug '${slug}'.`, error);
            this.router.navigate(['/']);
            return of(null);
          })
        );
      })
    );
  }

  private getApiPageName(slug: string): string {
    switch (slug.toLowerCase()) {
      case 'about':
        return 'AboutUs';
      case 'privacy':
        return 'PrivacyPolicy';
      case 'terms':
        return 'TermsOfService';
      default:
        return slug
          .split('-')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join('');
    }
  }

  formatTitle(pageName: string): string {
    if (!pageName) return 'Content Page';
    return pageName.replace(/([A-Z])/g, ' $1').trim();
  }
}