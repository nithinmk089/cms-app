import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { Observable, map } from 'rxjs';
import { Faq } from '../models/faq.model';

@Injectable({
  providedIn: 'root'
})
export class FaqService {
  private api = inject(ApiService);

  getAllFaqs(): Observable<Faq[]> {
    return this.api.get<Faq[]>('/PublicData/faqs').pipe(map(res => res.data));
  }
}