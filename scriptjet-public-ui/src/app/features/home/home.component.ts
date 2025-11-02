import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin, Observable, map } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { FaqService } from '../../core/services/faq.service';
import { TestimonialService } from '../../core/services/testimonial.service';
import { Product } from '../../core/models/product.model';
import { Faq } from '../../core/models/faq.model';
import { Testimonial } from '../../core/models/testimonial.model';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { RouterLink } from '@angular/router';
import { TestimonialSliderComponent } from '../../shared/components/testimonial-slider/testimonial-slider.component';
import { HeroSliderComponent } from '../../shared/components/hero-slider/hero-slider.component'; // <-- 1. IMPORT HeroSliderComponent

interface HomePageData {
  products: Product[];
  faqs: Faq[];
  testimonials: Testimonial[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ButtonComponent, RouterLink, TestimonialSliderComponent, HeroSliderComponent], // <-- 2. ADD HeroSliderComponent
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);
  private faqService = inject(FaqService);
  private testimonialService = inject(TestimonialService);

  data$!: Observable<HomePageData>;

  ngOnInit(): void {
    this.data$ = forkJoin({
      // We will fetch ALL published products and let the slider display them
      products: this.productService.getPublishedProducts(),
      faqs: this.faqService.getAllFaqs(),
      testimonials: this.testimonialService.getFeaturedTestimonials()
    }).pipe(
      map(({ products, faqs, testimonials }) => {
        return {
          products: products,
          faqs: faqs,
          testimonials: testimonials
        };
      })
    );
  }
}