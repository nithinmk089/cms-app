import { Component, OnInit } from '@angular/core';
import { ReleaseNote } from '../../core/models/release-note.model';
import { Product } from '../../core/models/product.model';
import { ReleaseNoteService } from '../../core/services/release-note.service';
import { ProductService } from '../../core/services/product.service';
import { NotificationService } from '../../core/services/notification.service';
import { PageEvent } from '../../shared/paginator/paginator.component';
import { forkJoin } from 'rxjs';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-release-note-manager',
  standalone: false,
  templateUrl: './release-note-manager.component.html',
  styleUrls: ['./release-note-manager.component.scss']
})
export class ReleaseNoteManagerComponent implements OnInit {
  isLoading = true;
  releaseNotes: ReleaseNote[] = [];
  products: Product[] = [];
  productMap = new Map<number, string>();
  
  totalCount = 0;
  pageSize = 10;
  pageIndex = 0;
  
  isEditModalOpen = false;
  editingNote: ReleaseNote | null = null;
  isConfirmModalOpen = false;
  noteToDeleteId: number | null = null;

  searchControl = new FormControl('');

  constructor(
    private noteService: ReleaseNoteService,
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
      notes: this.noteService.getNotes(this.pageIndex + 1, this.pageSize, searchQuery),
      products: this.productService.getProductsSimple()
    }).subscribe({
      next: ({ notes, products }) => {
        const pagedResult = notes.data;
        this.releaseNotes = pagedResult.items;
        this.totalCount = pagedResult.totalCount;

        this.products = products.data;
        this.productMap.clear();
        this.products.forEach(p => this.productMap.set(p.id, p.name));

        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load data", err);
        this.notificationService.show('Failed to load release notes.', 'error');
        this.isLoading = false;
      }
    });
  }

  openEditDialog(note?: ReleaseNote): void {
    this.editingNote = note || null;
    this.isEditModalOpen = true;
  }

  closeEditDialog(): void {
    this.isEditModalOpen = false;
    this.editingNote = null;
  }

  handleFormSubmit(note: ReleaseNote): void {
    const operation = note.id
      ? this.noteService.updateNote(note.id, note)
      : this.noteService.createNote(note);
    
    operation.subscribe({
      next: () => {
        this.notificationService.show('Release note saved successfully!');
        this.closeEditDialog();
        this.loadData();
      },
      error: (err) => {
        console.error("Failed to save release note", err);
        this.notificationService.show('Failed to save release note.', 'error');
      }
    });
  }

  openConfirmDialog(id: number): void {
    this.noteToDeleteId = id;
    this.isConfirmModalOpen = true;
  }

  closeConfirmDialog(): void {
    this.isConfirmModalOpen = false;
    this.noteToDeleteId = null;
  }

  handleDeleteConfirm(): void {
    if (!this.noteToDeleteId) return;

    this.noteService.deleteNote(this.noteToDeleteId).subscribe({
      next: () => {
        this.notificationService.show('Release note deleted successfully!');
        this.closeConfirmDialog();
        this.loadData();
      },
      error: (err) => {
        console.error("Failed to delete release note", err);
        this.notificationService.show('Failed to delete release note.', 'error');
        this.closeConfirmDialog();
      }
    });
  }
}