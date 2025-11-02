import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContentPage } from '../../core/models/content-page.model';

@Component({
  selector: 'app-content-page-edit-dialog',
  standalone: false,
  templateUrl: './content-page-edit-dialog.component.html',
  styleUrl: './content-page-edit-dialog.component.scss'
})

export class ContentPageEditDialogComponent implements OnInit {
  @Input() page: ContentPage | null = null;
  @Output() save = new EventEmitter<ContentPage>();
  @Output() cancel = new EventEmitter<void>();

  pageForm: FormGroup;
  
  constructor(private fb: FormBuilder) {
    this.pageForm = this.fb.group({
      id: [null],
      pageName: ['', Validators.required],
      contentMarkdown: ['']
    });
  }

  ngOnInit(): void {
    if (this.page) {
      this.pageForm.patchValue(this.page);
    }
  }

  onSave(): void {
    if (this.pageForm.valid) {
      this.save.emit(this.pageForm.value);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
