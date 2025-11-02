import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface PageEvent {
  pageIndex: number;
  pageSize: number;
  length: number;
}

@Component({
  selector: 'app-paginator',
  standalone: false,
  templateUrl: './paginator.component.html',
  styleUrls: ['./paginator.component.scss']
})

export class PaginatorComponent {
  // Make Math available in the template
  Math = Math;

  @Input() length = 0;
  @Input() pageSize = 10;
  @Input() pageIndex = 0;
  @Input() pageSizeOptions: number[] = [5, 10, 25, 100];

  @Output() page = new EventEmitter<PageEvent>();

  get totalPages(): number {
    return Math.ceil(this.length / this.pageSize);
  }
  get isFirstPage(): boolean { return this.pageIndex === 0; }
  get isLastPage(): boolean { return this.pageIndex >= this.totalPages - 1; }

  goToPage(index: number): void {
    if (index >= 0 && index < this.totalPages) {
      this.pageIndex = index;
      this.emitPageEvent();
    }
  }

  nextPage(): void {
    if (!this.isLastPage) {
      this.pageIndex++;
      this.emitPageEvent();
    }
  }

  previousPage(): void {
    if (!this.isFirstPage) {
      this.pageIndex--;
      this.emitPageEvent();
    }
  }

  // Correctly type the event to fix the template errors
  changePageSize(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    if (selectElement) {
      const newSize = Number(selectElement.value);
      this.pageIndex = 0;
      this.pageSize = newSize;
      this.emitPageEvent();
    }
  }

  private emitPageEvent(): void {
    this.page.emit({
      length: this.length,
      pageIndex: this.pageIndex,
      pageSize: this.pageSize
    });
  }
}