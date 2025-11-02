import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ContactSubmission } from '../../core/models/contact-submission.model';

@Component({
  selector: 'app-contact-submission-view-dialog',
  standalone: false,
  templateUrl: './contact-submission-view-dialog.component.html',
  styleUrl: './contact-submission-view-dialog.component.scss'
})
export class ContactSubmissionViewDialogComponent {
  @Input() submission: ContactSubmission | null = null;
  @Output() close = new EventEmitter<void>();

  onClose(): void {
    this.close.emit();
  }
}