import { Component, OnInit } from '@angular/core';
import { BlogArticle } from '../../core/models/blog-article.model';
import { BlogService } from '../../core/services/blog.service';
import { NotificationService } from '../../core/services/notification.service';
import { PageEvent } from '../../shared/paginator/paginator.component';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, startWith, switchMap } from 'rxjs/operators';
import { combineLatest } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-blog-manager',
  standalone: false,
  templateUrl: './blog-manager.component.html',
  styleUrls: ['./blog-manager.component.scss']
})

export class BlogManagerComponent implements OnInit {
  isLoading = true;
  articles: BlogArticle[] = [];

  totalCount = 0;
  pageSize = 10;
  pageIndex = 0;

  isEditModalOpen = false;
  editingArticle: BlogArticle | null = null;
  isConfirmModalOpen = false;
  articleToDeleteId: number | null = null;

  searchControl = new FormControl('');

  constructor(
    private blogService: BlogService,
    private notificationService: NotificationService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.pageIndex = 0;
      this.loadArticles();
    });

    this.loadArticles();
  }

  loadArticles(event?: PageEvent): void {
    this.isLoading = true;
    this.pageIndex = event ? event.pageIndex : 0;
    this.pageSize = event ? event.pageSize : 10;
    const searchQuery = this.searchControl.value || undefined;

    this.blogService.getArticles(this.pageIndex + 1, this.pageSize, searchQuery).subscribe({
      next: (response) => {
        const pagedResult = response.data;
        this.articles = pagedResult.items;
        this.totalCount = pagedResult.totalCount;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load articles", err);
        this.notificationService.show('Failed to load articles.', 'error');
        this.isLoading = false;
      }
    });
  }

  openEditDialog(article?: BlogArticle): void {
    this.editingArticle = article || null;
    this.isEditModalOpen = true;
  }

  closeEditDialog(): void {
    this.isEditModalOpen = false;
    this.editingArticle = null;
  }

  handleFormSubmit(article: BlogArticle): void {
    const operation = article.id
      ? this.blogService.updateArticle(article.id, article)
      : this.blogService.createArticle(article);
    
    operation.subscribe({
      next: () => {
        this.notificationService.show('Article saved successfully!');
        this.closeEditDialog();
        this.loadArticles();
      },
      error: (err) => {
        console.error("Failed to save article", err);
        this.notificationService.show(err.error?.message ||'Failed to save article.', 'error');
      }
    });
  }

  openConfirmDialog(id: number): void {
    this.articleToDeleteId = id;
    this.isConfirmModalOpen = true;
  }

  closeConfirmDialog(): void {
    this.isConfirmModalOpen = false;
    this.articleToDeleteId = null;
  }

  handleDeleteConfirm(): void {
    if (!this.articleToDeleteId) return;

    this.blogService.deleteArticle(this.articleToDeleteId).subscribe({
      next: () => {
        this.notificationService.show('Article deleted successfully!');
        this.closeConfirmDialog();
        this.loadArticles();
      },
      error: (err) => {
        console.error("Failed to delete article", err);
        this.notificationService.show('Failed to delete article.', 'error');
        this.closeConfirmDialog();
      }
    });
  }
}