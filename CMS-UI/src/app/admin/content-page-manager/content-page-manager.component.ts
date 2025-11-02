import { Component, OnInit } from '@angular/core';
import { ContentPage } from '../../core/models/content-page.model';
import { ContentPageService } from '../../core/services/content-page.service';
import { NotificationService } from '../../core/services/notification.service';
import { PageEvent } from '../../shared/paginator/paginator.component';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-content-page-manager',
  standalone: false,
  templateUrl: './content-page-manager.component.html',
  styleUrls: ['./content-page-manager.component.scss']
})
export class ContentPageManagerComponent implements OnInit {
  isLoading = true;
  pages: ContentPage[] = [];
  
  totalCount = 0;
  pageSize = 10;
  pageIndex = 0;
  
  isEditModalOpen = false;
  editingPage: ContentPage | null = null;
  isConfirmModalOpen = false;
  pageToDeleteId: number | null = null;

  searchControl = new FormControl('');

  constructor(
    private pageService: ContentPageService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.pageIndex = 0;
      this.loadPages();
    });
    this.loadPages();
  }

  loadPages(event?: PageEvent): void {
    this.isLoading = true;
    this.pageIndex = event ? event.pageIndex : 0;
    this.pageSize = event ? event.pageSize : 10;
    const searchQuery = this.searchControl.value || undefined;

    this.pageService.getPages(this.pageIndex + 1, this.pageSize, searchQuery).subscribe({
      next: (response) => {
        const pagedResult = response.data;
        this.pages = pagedResult.items;
        this.totalCount = pagedResult.totalCount;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load content pages", err);
        this.notificationService.show('Failed to load content pages.', 'error');
        this.isLoading = false;
      }
    });
  }

  openEditDialog(page?: ContentPage): void {
    this.editingPage = page || null;
    this.isEditModalOpen = true;
  }

  closeEditDialog(): void {
    this.isEditModalOpen = false;
    this.editingPage = null;
  }

  handleFormSubmit(page: ContentPage): void {
    const operation = page.id
      ? this.pageService.updatePage(page.id, page)
      : this.pageService.createPage(page);
    
    operation.subscribe({
      next: () => {
        this.notificationService.show('Page saved successfully!');
        this.closeEditDialog();
        this.loadPages();
      },
      error: (err) => {
        console.error("Failed to save page", err);
        this.notificationService.show('Failed to save page.', 'error');
      }
    });
  }

  openConfirmDialog(id: number): void {
    this.pageToDeleteId = id;
    this.isConfirmModalOpen = true;
  }

  closeConfirmDialog(): void {
    this.isConfirmModalOpen = false;
    this.pageToDeleteId = null;
  }

  handleDeleteConfirm(): void {
    if (!this.pageToDeleteId) return;

    this.pageService.deletePage(this.pageToDeleteId).subscribe({
      next: () => {
        this.notificationService.show('Page deleted successfully!');
        this.closeConfirmDialog();
        this.loadPages();
      },
      error: (err) => {
        console.error("Failed to delete page", err);
        this.notificationService.show('Failed to delete page.', 'error');
        this.closeConfirmDialog();
      }
    });
  }
}