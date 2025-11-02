import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-user-edit-dialog',
  standalone: false,
  templateUrl: './user-edit-dialog.component.html',
  styleUrl: './user-edit-dialog.component.scss'
})

export class UserEditDialogComponent implements OnInit {
  @Input() user: User | null = null;
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  userForm: FormGroup;
  isEditMode = false;
  roles = ['Admin', 'ContentEditor'];
  
  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      id: [null],
      username: ['', Validators.required],
      role: ['', Validators.required],
      password: [''] // Conditionally required
    });
  }

  ngOnInit(): void {
  this.isEditMode = !!this.user;
  // ONLY patch the value if the user object exists
  if (this.isEditMode && this.user) {
    this.userForm.patchValue(this.user);
  } else {
    this.userForm.get('password')?.setValidators([Validators.required, Validators.minLength(8)]);
  }
}

  onSave(): void {
    if (this.userForm.valid) {
      this.save.emit(this.userForm.value);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}