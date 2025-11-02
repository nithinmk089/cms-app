import { Component, EventEmitter, Input, OnInit, OnDestroy, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { BlogArticle, Category } from '../../core/models/blog-article.model';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime } from 'rxjs/operators';
import { CategoryService } from '../../core/services/category.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-blog-edit-dialog',
  standalone: false,
  templateUrl: './blog-edit-dialog.component.html',
  styleUrl: './blog-edit-dialog.component.scss'
})
export class BlogEditDialogComponent implements OnInit, OnDestroy {
  @Input() article: BlogArticle | null = null;
  @Output() save = new EventEmitter<any>(); // Changed to any to handle categoryIds
  @Output() cancel = new EventEmitter<void>();

  blogForm: FormGroup;
  isEditMode = false;
  allCategories: Category[] = [];
  private unsubscribe$ = new Subject<void>();
  
  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private notificationService: NotificationService
  ) {
    this.blogForm = this.fb.group({
      id: [null],
      title: ['', Validators.required],
      slug: ['', Validators.required],
      contentMarkdown: [''],
      metaTitle: ['', Validators.required],
      metaDescription: ['', Validators.required],
      isPublished: [false],
      categoryIds: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.isEditMode = !!this.article;
    this.loadCategories();

    this.blogForm.get('title')?.valueChanges
      .pipe(
        debounceTime(300),
        takeUntil(this.unsubscribe$)
      )
      .subscribe(title => {
        if (this.blogForm.get('slug')?.pristine) {
          this.generateSlug(title);
        }
      });

    if (this.isEditMode && this.article) {
      this.blogForm.patchValue(this.article);
    }
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe(res => {
      this.allCategories = res.data;
      if (this.isEditMode && this.article?.categories) {
        this.setInitialCategories();
      }
    });
  }
  
  setInitialCategories(): void {
    const categoryIdsFormArray = this.blogForm.get('categoryIds') as FormArray;
    categoryIdsFormArray.clear();
    this.article?.categories?.forEach(cat => categoryIdsFormArray.push(this.fb.control(cat.id.toString())));
  }
  
  onCategoryChange(event: any): void {
    const categoryIdsFormArray = this.blogForm.get('categoryIds') as FormArray;
    if (event.target.checked) {
      categoryIdsFormArray.push(this.fb.control(event.target.value));
    } else {
      const index = categoryIdsFormArray.controls.findIndex(x => x.value === event.target.value);
      categoryIdsFormArray.removeAt(index);
    }
  }

  isCategoryChecked(categoryId: number): boolean {
    const categoryIdsFormArray = this.blogForm.get('categoryIds') as FormArray;
    return categoryIdsFormArray.value.includes(categoryId.toString());
  }

  addNewCategory(name: string): void {
    if (!name || this.allCategories.some(c => c.name.toLowerCase() === name.toLowerCase().trim())) {
      this.notificationService.show('Category name cannot be empty or already exist.', 'error');
      return;
    }
    
    const slug = name.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
    this.categoryService.createCategory({ name: name.trim(), slug }).subscribe({
        next: (res) => {
            const newCategory = res.data;
            this.allCategories.push(newCategory);
            const categoryIdsFormArray = this.blogForm.get('categoryIds') as FormArray;
            categoryIdsFormArray.push(this.fb.control(newCategory.id.toString()));
            this.notificationService.show(`Category '${newCategory.name}' created and added.`);
        },
        error: (err) => {
            this.notificationService.show('Failed to create category.', 'error');
        }
    });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  generateSlug(title: string): void {
    const slug = title
      .toLowerCase().trim()
      .replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
    this.blogForm.get('slug')?.setValue(slug);
  }

  onSave(): void {
    if (this.blogForm.valid) {
      this.save.emit(this.blogForm.value);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}