import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { FaqService } from '../../core/services/faq.service';
import { Faq } from '../../core/models/faq.model';

@Component({
  selector: 'app-faq-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faq-page.component.html',
  styleUrl: './faq-page.component.scss'
})
export class FaqPageComponent implements OnInit {
  private faqService = inject(FaqService);
  faqs$!: Observable<Faq[]>;

  ngOnInit(): void {
    this.faqs$ = this.faqService.getAllFaqs();
  }
}