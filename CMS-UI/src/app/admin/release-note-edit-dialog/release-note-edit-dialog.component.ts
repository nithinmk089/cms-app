import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReleaseNote } from '../../core/models/release-note.model';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-release-note-edit-dialog',
  standalone: false,
  templateUrl: './release-note-edit-dialog.component.html',
  styleUrl: './release-note-edit-dialog.component.scss'
})

export class ReleaseNoteEditDialogComponent implements OnInit {
  @Input() note: ReleaseNote | null = null;
  @Input() products: Product[] = []; // Receives the product list from the parent
  @Output() save = new EventEmitter<ReleaseNote>();
  @Output() cancel = new EventEmitter<void>();

  noteForm: FormGroup;
  
  constructor(private fb: FormBuilder) {
    this.noteForm = this.fb.group({
      id: [null],
      productId: [null, Validators.required],
      version: ['', Validators.required],
      notesMarkdown: [''],
      releaseDate: [new Date().toISOString().substring(0, 10), Validators.required], // For date input
      isPublished: [false]
    });
  }

  ngOnInit(): void {
    if (this.note) {
      // Format the date correctly for the form control
      const noteData = {
        ...this.note,
        releaseDate: new Date(this.note.releaseDate).toISOString().substring(0, 10)
      };
      this.noteForm.patchValue(noteData);
    }
  }

  onSave(): void {
    if (this.noteForm.valid) {
      this.save.emit(this.noteForm.value);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}