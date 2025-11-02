import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { ContentPageService } from '../../../core/services/content-page.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent implements OnInit {
  private contentPageService = inject(ContentPageService);
  
  currentYear = new Date().getFullYear();
  footerLinks$!: Observable<string[]>;

  ngOnInit(): void {
    this.footerLinks$ = this.contentPageService.getFooterLinks();
  }

  pageNameToSlug(pageName: string): string {
    return pageName
      .replace(/([A-Z])/g, '-$1')
      .toLowerCase()
      .substring(1);
  }

  formatTitle(pageName: string): string {
    return pageName.replace(/([A-Z])/g, ' $1').trim();
  }
}