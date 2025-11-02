import { Component, OnInit } from '@angular/core';
import { Category } from '../../core/models/blog-article.model';
import { CategoryService } from '../../core/services/category.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-category-manager',
  standalone: false,
  templateUrl: './category-manager.component.html',
  styleUrl: './category-manager.component.scss'
})

export class CategoryManagerComponent implements OnInit {
  isLoading = true;
  categories: Category[] = [];
  
  isEditModalOpen = false;
  editingCategory: Category | null = null;
  isConfirmModalOpen = false;
  categoryToDeleteId: number | null = null;

  constructor(
    private categoryService: CategoryService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.isLoading = true;
    this.categoryService.getCategories().subscribe({
      next: (response) => {
        this.categories = response.data; 
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load categories", err);
        this.notificationService.show('Failed to load categories.', 'error');
        this.isLoading = false;
      }
    });
  }

  openDialog(category?: Category): void {
    this.editingCategory = category || null;
    this.isEditModalOpen = true;
  }

  closeDialogs(): void {
    this.isEditModalOpen = false;
    this.isConfirmModalOpen = false;
    this.editingCategory = null;
    this.categoryToDeleteId = null;
  }

  openConfirmDialog(id: number): void {
    this.categoryToDeleteId = id;
    this.isConfirmModalOpen = true;
  }

  handleFormSubmit(category: Category): void {
    const operation = category.id
      ? this.categoryService.updateCategory(category.id, category)
      : this.categoryService.createCategory({ name: category.name, slug: category.slug });
    
    operation.subscribe({
      next: () => {
        this.notificationService.show('Category saved successfully!');
        this.closeDialogs();
        this.loadCategories();
      },
      error: (err) => {
        console.error("Failed to save category", err);
        this.notificationService.show('Failed to save category.', 'error');
      }
    });
  }
  
  handleDeleteConfirm(): void {
    if (!this.categoryToDeleteId) return;

    this.categoryService.deleteCategory(this.categoryToDeleteId).subscribe({
      next: () => {
        this.notificationService.show('Category deleted successfully!');
        this.closeDialogs();
        this.loadCategories();
      },
      error: (err) => {
        console.error("Failed to delete category", err);
        this.notificationService.show('Failed to delete category.', 'error');
        this.closeDialogs();
      }
    });
  }
}