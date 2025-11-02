import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FAQ } from '../../core/models/faq.model';

@Component({
  selector: 'app-faq-edit-dialog',
  standalone: false,
  templateUrl: './faq-edit-dialog.component.html',
  styleUrl: './faq-edit-dialog.component.scss'
})

export class FaqEditDialogComponent implements OnInit {
  @Input() faq: FAQ | null = null;
  @Output() save = new EventEmitter<FAQ>();
  @Output() cancel = new EventEmitter<void>();

  faqForm: FormGroup;
  
  constructor(private fb: FormBuilder) {
    this.faqForm = this.fb.group({
      id: [null],
      question: ['', Validators.required],
      answerMarkdown: ['', Validators.required],
      category: ['']
    });
  }

  ngOnInit(): void {
    if (this.faq) {
      this.faqForm.patchValue(this.faq);
    }
  }

  onSave(): void {
    if (this.faqForm.valid) {
      this.save.emit(this.faqForm.value);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}