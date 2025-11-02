import { Component, OnInit } from '@angular/core';
import { FAQ } from '../../core/models/faq.model';
import { FaqService } from '../../core/services/faq.service';
import { NotificationService } from '../../core/services/notification.service';
import { PageEvent } from '../../shared/paginator/paginator.component';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-faq-manager',
  standalone: false,
  templateUrl: './faq-manager.component.html',
  styleUrls: ['./faq-manager.component.scss']
})
export class FaqManagerComponent implements OnInit {
  isLoading = true;
  faqs: FAQ[] = [];
  
  totalCount = 0;
  pageSize = 10;
  pageIndex = 0;
  
  isEditModalOpen = false;
  editingFaq: FAQ | null = null;
  isConfirmModalOpen = false;
  faqToDeleteId: number | null = null;

  searchControl = new FormControl('');

  constructor(
    private faqService: FaqService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.pageIndex = 0;
      this.loadFaqs();
    });
    this.loadFaqs();
  }

  loadFaqs(event?: PageEvent): void {
    this.isLoading = true;
    this.pageIndex = event ? event.pageIndex : 0;
    this.pageSize = event ? event.pageSize : 10;
    const searchQuery = this.searchControl.value || undefined;

    this.faqService.getFaqs(this.pageIndex + 1, this.pageSize, searchQuery).subscribe({
      next: (response) => {
        const pagedResult = response.data;
        this.faqs = pagedResult.items;
        this.totalCount = pagedResult.totalCount;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load FAQs", err);
        this.notificationService.show('Failed to load FAQs.', 'error');
        this.isLoading = false;
      }
    });
  }

  openEditDialog(faq?: FAQ): void {
    this.editingFaq = faq || null;
    this.isEditModalOpen = true;
  }

  closeEditDialog(): void {
    this.isEditModalOpen = false;
    this.editingFaq = null;
  }

  handleFormSubmit(faq: FAQ): void {
    const operation = faq.id
      ? this.faqService.updateFaq(faq.id, faq)
      : this.faqService.createFaq(faq);
    
    operation.subscribe({
      next: () => {
        this.notificationService.show('FAQ saved successfully!');
        this.closeEditDialog();
        this.loadFaqs();
      },
      error: (err) => {
        console.error("Failed to save FAQ", err);
        this.notificationService.show('Failed to save FAQ.', 'error');
      }
    });
  }

  openConfirmDialog(id: number): void {
    this.faqToDeleteId = id;
    this.isConfirmModalOpen = true;
  }

  closeConfirmDialog(): void {
    this.isConfirmModalOpen = false;
    this.faqToDeleteId = null;
  }

  handleDeleteConfirm(): void {
    if (!this.faqToDeleteId) return;

    this.faqService.deleteFaq(this.faqToDeleteId).subscribe({
      next: () => {
        this.notificationService.show('FAQ deleted successfully!');
        this.closeConfirmDialog();
        this.loadFaqs();
      },
      error: (err) => {
        console.error("Failed to delete FAQ", err);
        this.notificationService.show('Failed to delete FAQ.', 'error');
        this.closeConfirmDialog();
      }
    });
  }
}