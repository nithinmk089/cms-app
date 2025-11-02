import { Component, OnInit } from '@angular/core';
import { User } from '../../core/models/user.model';
import { UserService } from '../../core/services/user.service';
import { NotificationService } from '../../core/services/notification.service';
import { PageEvent } from '../../shared/paginator/paginator.component';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-user-management',
  standalone: false,
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.scss']
})
export class UserManagementComponent implements OnInit {
  isLoading = true;
  users: User[] = [];

  totalCount = 0;
  pageSize = 10;
  pageIndex = 0;

  isEditModalOpen = false;
  isPasswordModalOpen = false;
  isConfirmModalOpen = false;
  editingUser: User | null = null;
  userToDeleteId: number | null = null;

  searchControl = new FormControl('');

  constructor(
    private userService: UserService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.pageIndex = 0;
      this.loadUsers();
    });
    this.loadUsers();
  }

  loadUsers(event?: PageEvent): void {
    this.isLoading = true;
    this.pageIndex = event ? event.pageIndex : 0;
    this.pageSize = event ? event.pageSize : 10;
    const searchQuery = this.searchControl.value || undefined;

    this.userService.getUsers(this.pageIndex + 1, this.pageSize, searchQuery).subscribe({
      next: (response) => {
        const pagedResult = response.data;
        this.users = pagedResult.items;
        this.totalCount = pagedResult.totalCount;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load users", err);
        this.notificationService.show('Failed to load users.', 'error');
        this.isLoading = false;
      }
    });
  }

  openEditDialog(user?: User): void {
    this.editingUser = user || null;
    this.isEditModalOpen = true;
  }

  openPasswordDialog(user: User): void {
    this.editingUser = user;
    this.isPasswordModalOpen = true;
  }

  openConfirmDialog(id: number): void {
    this.userToDeleteId = id;
    this.isConfirmModalOpen = true;
  }

  closeDialogs(): void {
    this.isEditModalOpen = false;
    this.isPasswordModalOpen = false;
    this.isConfirmModalOpen = false;
    this.editingUser = null;
    this.userToDeleteId = null;
  }

  handleUserFormSubmit(userData: any): void {
    const operation = userData.id
      ? this.userService.updateUser(userData.id, { username: userData.username, role: userData.role })
      : this.userService.createUser(userData);

    operation.subscribe({
      next: () => {
        this.notificationService.show('User saved successfully!');
        this.closeDialogs();
        this.loadUsers();
      },
      error: (err) => {
        console.error("Failed to save user", err);
        this.notificationService.show('Failed to save user.', 'error');
      }
    });
  }

  handlePasswordResetSubmit(newPassword: string): void {
    if (!this.editingUser) return;

    this.userService.resetPassword(this.editingUser.id, newPassword).subscribe({
      next: () => {
        this.notificationService.show('Password reset successfully!');
        this.closeDialogs();
      },
      error: (err) => {
        console.error("Failed to reset password", err);
        this.notificationService.show('Failed to reset password.', 'error');
      }
    });
  }

  handleDeleteConfirm(): void {
    if (!this.userToDeleteId) return;

    this.userService.deleteUser(this.userToDeleteId).subscribe({
      next: (response) => {
        this.notificationService.show('User deleted successfully!');
        this.closeDialogs();

        if (response.data?.autoLogout) {
          localStorage.removeItem('scriptjet_token');
          window.location.reload();
        } else {
          this.loadUsers();
        }
      },
      error: (err) => {
        console.error("Failed to delete user", err);
        this.notificationService.show(err.error?.message || 'Failed to delete user.', 'error');
        this.closeDialogs();
      }
    });
  }
}