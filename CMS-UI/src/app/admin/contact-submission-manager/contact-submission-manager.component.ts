import { Component, OnInit } from '@angular/core';
import { ContactSubmissionService } from '../../core/services/contact-submission.service';
import { NotificationService } from '../../core/services/notification.service';
import { PageEvent } from '../../shared/paginator/paginator.component';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { ActivatedRoute } from '@angular/router';
import { ContactSubmission } from '../../core/models/contact-submission.model';

@Component({
  selector: 'app-contact-submission-manager',
  standalone: false,
  templateUrl: './contact-submission-manager.component.html',
  styleUrls: ['./contact-submission-manager.component.scss']
})
export class ContactSubmissionManagerComponent implements OnInit {
  isLoading = true;
  submissions: ContactSubmission[] = [];
  
  totalCount = 0;
  pageSize = 10;
  pageIndex = 0;
  
  isViewModalOpen = false;
  viewingSubmission: ContactSubmission | null = null;
  isConfirmModalOpen = false;
  submissionToDeleteId: number | null = null;

  searchControl = new FormControl('');

  constructor(
    private submissionService: ContactSubmissionService,
    private notificationService: NotificationService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.pageIndex = 0;
      this.loadSubmissions();
    });

    this.loadSubmissions();
    
    // Check for query param to open a submission directly (from dashboard)
    this.route.queryParams.subscribe(params => {
      const submissionIdToOpen = params['open'];
      if (submissionIdToOpen) {
        this.openViewDialogById(Number(submissionIdToOpen));
      }
    });
  }

  loadSubmissions(event?: PageEvent): void {
    this.isLoading = true;
    this.pageIndex = event ? event.pageIndex : 0;
    this.pageSize = event ? event.pageSize : 10;
    const searchQuery = this.searchControl.value || undefined;

    this.submissionService.getSubmissions(this.pageIndex + 1, this.pageSize, searchQuery).subscribe({
      next: (response) => {
        const pagedResult = response.data;
        this.submissions = pagedResult.items;
        this.totalCount = pagedResult.totalCount;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load submissions", err);
        this.notificationService.show('Failed to load submissions.', 'error');
        this.isLoading = false;
      }
    });
  }

  openViewDialog(submission: ContactSubmission): void {
    this.openViewDialogById(submission.id, submission);
  }

  openViewDialogById(submissionId: number, existingSubmission?: ContactSubmission): void {
    this.submissionService.getSubmissionById(submissionId).subscribe({
        next: (response) => {
            this.viewingSubmission = response.data;
            this.isViewModalOpen = true;
            // Mark the submission as read in the current list
            const foundInList = this.submissions.find(s => s.id === submissionId);
            if (foundInList) {
                foundInList.isRead = true;
            }
        },
        error: (err) => {
            console.error("Failed to load submission details", err);
            this.notificationService.show('Failed to load submission details.', 'error');
        }
    });
  }

  closeViewDialog(): void {
    this.isViewModalOpen = false;
    this.viewingSubmission = null;
  }

  openConfirmDialog(id: number): void {
    this.submissionToDeleteId = id;
    this.isConfirmModalOpen = true;
  }

  closeConfirmDialog(): void {
    this.isConfirmModalOpen = false;
    this.submissionToDeleteId = null;
  }

  handleDeleteConfirm(): void {
    if (!this.submissionToDeleteId) return;

    this.submissionService.deleteSubmission(this.submissionToDeleteId).subscribe({
      next: () => {
        this.notificationService.show('Submission deleted successfully!');
        this.closeConfirmDialog();
        this.loadSubmissions();
      },
      error: (err) => {
        console.error("Failed to delete submission", err);
        this.notificationService.show('Failed to delete submission.', 'error');
        this.closeConfirmDialog();
      }
    });
  }
}