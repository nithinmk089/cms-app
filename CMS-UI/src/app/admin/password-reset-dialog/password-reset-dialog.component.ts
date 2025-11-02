import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-password-reset-dialog',
  standalone: false,
  templateUrl: './password-reset-dialog.component.html',
  styleUrl: './password-reset-dialog.component.scss'
})

export class PasswordResetDialogComponent {
  @Output() save = new EventEmitter<string>();
  @Output() cancel = new EventEmitter<void>();

  passwordForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.passwordForm = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  onSave(): void {
    if (this.passwordForm.valid) {
      this.save.emit(this.passwordForm.value.newPassword);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}