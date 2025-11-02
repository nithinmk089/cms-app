import { Component, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import Swiper from 'swiper';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

Swiper.use([Autoplay, Navigation, Pagination]);

@Component({
  selector: 'app-product-slider',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-slider.component.html',
  styleUrl: './product-slider.component.scss'
})
export class ProductSliderComponent implements AfterViewInit, OnChanges {
  @Input() products: Product[] = [];
  private swiperInstance: Swiper | undefined;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['products'] && this.swiperInstance) {
      this.swiperInstance.update();
    }
  }

  ngAfterViewInit(): void {
    if (this.products.length > 0) {
      this.initSwiper();
    }
  }

  private initSwiper(): void {
    this.swiperInstance = new Swiper('.product-swiper', {
      loop: false,
      slidesPerView: 1,
      spaceBetween: 30,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 30
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 40
        }
      }
    });
  }
}