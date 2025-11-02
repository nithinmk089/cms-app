import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, tap } from 'rxjs/operators';
import { Product } from '../../core/models/product.model';
import { ReleaseNote } from '../../core/models/release-note.model';
import { Title, Meta } from '@angular/platform-browser';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { MarkdownViewComponent } from '../../shared/components/markdown-view/markdown-view.component';
import { ProductPageData } from '../../core/resolvers/product-detail.resolver';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, MarkdownViewComponent],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private titleService = inject(Title);
  private metaService = inject(Meta);

  data!: ProductPageData;
  features: string[] = [];

  ngOnInit(): void {
    this.route.data.pipe(
      map(data => data['resolvedData']),
      tap(data => this.updateMetaTags(data.product)),
    ).subscribe(data => {
      this.data = data;
      if (data.product && data.product.featuresList) {
        try {
          this.features = JSON.parse(data.product.featuresList);
        } catch (e) {
          console.error('Failed to parse product features list:', e);
          this.features = [];
        }
      }
    });
  }

  private updateMetaTags(product: Product): void {
    if (product) {
      this.titleService.setTitle(product.metaTitle);
      this.metaService.updateTag({ name: 'description', content: product.metaDescription });
      this.metaService.updateTag({ property: 'og:title', content: product.metaTitle });
      this.metaService.updateTag({ property: 'og:description', content: product.metaDescription });
    }
  }
}