import { Component, OnInit } from '@angular/core';
import { Product } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';
import { NotificationService } from '../../core/services/notification.service';
import { PageEvent } from '../../shared/paginator/paginator.component';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-product-manager',
  standalone: false,
  templateUrl: './product-manager.component.html',
  styleUrls: ['./product-manager.component.scss']
})

export class ProductManagerComponent implements OnInit {
  isLoading = true;
  products: Product[] = [];
  
  // Pagination State
  totalCount = 0;
  pageSize = 10;
  pageIndex = 0;
  
  // Modal State
  isEditModalOpen = false;
  editingProduct: Product | null = null;
  isConfirmModalOpen = false;
  productToDeleteId: number | null = null;
  searchControl = new FormControl('');

  constructor(
    private productService: ProductService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.pageIndex = 0;
      this.loadProducts();
    });
    this.loadProducts();
  }

  loadProducts(event?: PageEvent): void {
    this.isLoading = true;
    this.pageIndex = event ? event.pageIndex : 0;
    this.pageSize = event ? event.pageSize : 10;
    const searchQuery = this.searchControl.value || undefined;

    this.productService.getProducts(this.pageIndex + 1, this.pageSize, searchQuery).subscribe({
      next: (response) => {
        const pagedResult = response.data;
        this.products = pagedResult.items;
        this.totalCount = pagedResult.totalCount;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load products", err);
        this.notificationService.show('Failed to load products.', 'error');
        this.isLoading = false;
      }
    });
  }

  // --- Dialog Control Methods ---
  openDialog(product?: Product): void {
    this.editingProduct = product || null;
    this.isEditModalOpen = true;
  }

  closeDialogs(): void {
    this.isEditModalOpen = false;
    this.isConfirmModalOpen = false;
    this.editingProduct = null;
    this.productToDeleteId = null;
  }

  openConfirmDialog(id: number): void {
    this.productToDeleteId = id;
    this.isConfirmModalOpen = true;
  }

  // --- Action Handler Methods ---
  handleFormSubmit(product: Product): void {
    const operation = product.id
      ? this.productService.updateProduct(product.id, product)
      : this.productService.createProduct(product);
    
    operation.subscribe({
      next: () => {
        this.notificationService.show('Product saved successfully!');
        this.closeDialogs();
        this.loadProducts();
      },
      error: (err) => {
        console.error("Failed to save product", err);
        this.notificationService.show('Failed to save product.', 'error');
      }
    });
  }
  
  handleDeleteConfirm(): void {
    if (!this.productToDeleteId) return;

    this.productService.deleteProduct(this.productToDeleteId).subscribe({
      next: () => {
        this.notificationService.show('Product deleted successfully!');
        this.closeDialogs();
        this.loadProducts();
      },
      error: (err) => {
        console.error("Failed to delete product", err);
        this.notificationService.show('Failed to delete product.', 'error');
        this.closeDialogs();
      }
    });
  }
}