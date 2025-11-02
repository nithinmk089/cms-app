import { Component, AfterViewInit, Input, OnDestroy, ViewChild, ElementRef, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { ButtonComponent } from '../button/button.component';
import Swiper from 'swiper';
import { Autoplay, Navigation, EffectFade } from 'swiper/modules';

@Component({
  selector: 'app-hero-slider',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent],
  templateUrl: './hero-slider.component.html',
  styleUrl: './hero-slider.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class HeroSliderComponent implements AfterViewInit, OnDestroy {
  @Input() products: Product[] = [];
  @ViewChild('swiperContainer') swiperContainer!: ElementRef;
  
  private swiperInstance: Swiper | undefined;
  
  getFeatures(product: Product): string[] {
    try {
      const features = JSON.parse(product.featuresList);
      return Array.isArray(features) ? features : [];
    } catch (e) {
      return [];
    }
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.products.length > 0 && this.swiperContainer) {
        this.initSwiper();
      }
    }, 0);
  }

  private initSwiper(): void {
    this.swiperInstance = new Swiper(this.swiperContainer.nativeElement, {
      modules: [Navigation, Autoplay, EffectFade],
      loop: this.products.length > 1,
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      speed: 600,
      autoplay: {
        delay: 5000,
        disableOnInteraction: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      observer: true,
      observeParents: true,
    });
  }

  ngOnDestroy(): void {
    if (this.swiperInstance) {
      this.swiperInstance.destroy(true, true);
    }
  }
}