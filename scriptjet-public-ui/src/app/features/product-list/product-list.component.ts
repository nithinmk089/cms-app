import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { CardComponent } from '../../shared/components/card/card.component';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, CardComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  private titleService = inject(Title);
  private metaService = inject(Meta);

  products$!: Observable<Product[]>;

  ngOnInit(): void {
    this.titleService.setTitle('Our Products - ScriptJet.net');
    this.metaService.updateTag({ name: 'description', content: 'Browse our full range of high-quality, production-ready source code for developers.' });

    this.products$ = this.productService.getPublishedProducts();
  }
}