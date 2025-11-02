import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { Observable, map } from 'rxjs';
import { Testimonial } from '../models/testimonial.model';

@Injectable({
  providedIn: 'root'
})
export class TestimonialService {
  private api = inject(ApiService);

  getFeaturedTestimonials(): Observable<Testimonial[]> {
    return this.api.get<Testimonial[]>('/PublicData/featured-testimonials').pipe(map(res => res.data));
  }
}