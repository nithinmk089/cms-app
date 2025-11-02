import { Component, OnInit } from '@angular/core';
import { Testimonial } from '../../core/models/testimonial.model';
import { Product } from '../../core/models/product.model';
import { TestimonialService } from '../../core/services/testimonial.service';
import { ProductService } from '../../core/services/product.service';
import { NotificationService } from '../../core/services/notification.service';
import { PageEvent } from '../../shared/paginator/paginator.component';
import { forkJoin } from 'rxjs';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-testimonial-manager',
  standalone: false,
  templateUrl: './testimonial-manager.component.html',
  styleUrls: ['./testimonial-manager.component.scss']
})
export class TestimonialManagerComponent implements OnInit {
  isLoading = true;
  testimonials: Testimonial[] = [];
  products: Product[] = [];
  productMap = new Map<number, string>();
  
  totalCount = 0;
  pageSize = 10;
  pageIndex = 0;
  
  isEditModalOpen = false;
  editingTestimonial: Testimonial | null = null;
  isConfirmModalOpen = false;
  testimonialToDeleteId: number | null = null;

  searchControl = new FormControl('');

  constructor(
    private testimonialService: TestimonialService,
    private productService: ProductService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.pageIndex = 0;
      this.loadData();
    });
    this.loadData();
  }

  loadData(event?: PageEvent): void {
    this.isLoading = true;
    this.pageIndex = event ? event.pageIndex : 0;
    this.pageSize = event ? event.pageSize : 10;
    const searchQuery = this.searchControl.value || undefined;

    forkJoin({
      testimonials: this.testimonialService.getTestimonials(this.pageIndex + 1, this.pageSize, searchQuery),
      products: this.productService.getProductsSimple()
    }).subscribe({
      next: ({ testimonials, products }) => {
        const pagedResult = testimonials.data;
        this.testimonials = pagedResult.items;
        this.totalCount = pagedResult.totalCount;

        this.products = products.data;
        this.productMap.clear();
        this.products.forEach(p => this.productMap.set(p.id, p.name));

        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load data", err);
        this.notificationService.show('Failed to load testimonials.', 'error');
        this.isLoading = false;
      }
    });
  }

  openEditDialog(testimonial?: Testimonial): void {
    this.editingTestimonial = testimonial || null;
    this.isEditModalOpen = true;
  }

  closeEditDialog(): void {
    this.isEditModalOpen = false;
    this.editingTestimonial = null;
  }

  handleFormSubmit(testimonial: Testimonial): void {
    const operation = testimonial.id
      ? this.testimonialService.updateTestimonial(testimonial.id, testimonial)
      : this.testimonialService.createTestimonial(testimonial);
    
    operation.subscribe({
      next: () => {
        this.notificationService.show('Testimonial saved successfully!');
        this.closeEditDialog();
        this.loadData();
      },
      error: (err) => {
        console.error("Failed to save testimonial", err);
        this.notificationService.show('Failed to save testimonial.', 'error');
      }
    });
  }

  openConfirmDialog(id: number): void {
    this.testimonialToDeleteId = id;
    this.isConfirmModalOpen = true;
  }

  closeConfirmDialog(): void {
    this.isConfirmModalOpen = false;
    this.testimonialToDeleteId = null;
  }

  handleDeleteConfirm(): void {
    if (!this.testimonialToDeleteId) return;

    this.testimonialService.deleteTestimonial(this.testimonialToDeleteId).subscribe({
      next: () => {
        this.notificationService.show('Testimonial deleted successfully!');
        this.closeConfirmDialog();
        this.loadData();
      },
      error: (err) => {
        console.error("Failed to delete testimonial", err);
        this.notificationService.show('Failed to delete testimonial.', 'error');
        this.closeConfirmDialog();
      }
    });
  }
}