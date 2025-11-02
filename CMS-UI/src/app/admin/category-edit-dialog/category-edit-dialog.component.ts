import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Category } from '../../core/models/blog-article.model';

@Component({
  selector: 'app-category-edit-dialog',
  standalone: false,
  templateUrl: './category-edit-dialog.component.html',
  styleUrl: './category-edit-dialog.component.scss'
})

export class CategoryEditDialogComponent implements OnInit {
  @Input() category: Category | null = null;
  @Output() save = new EventEmitter<Category>();
  @Output() cancel = new EventEmitter<void>();

  categoryForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.categoryForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      slug: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.category) {
      this.categoryForm.patchValue(this.category);
    }

    this.categoryForm.get('name')?.valueChanges.subscribe(value => {
      if (this.categoryForm.get('slug')?.pristine) {
        this.generateSlug(value);
      }
    });
  }

  generateSlug(name: string): void {
    const slug = name
      .toLowerCase().trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
    this.categoryForm.get('slug')?.setValue(slug);
  }

  onSave(): void {
    if (this.categoryForm.valid) {
      this.save.emit(this.categoryForm.value);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
