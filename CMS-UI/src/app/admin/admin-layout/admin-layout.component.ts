import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { DashboardService } from '../../core/services/dashboard.service';

@Component({
  selector: 'app-admin-layout',
  standalone: false,
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.scss']
})
export class AdminLayoutComponent implements OnInit {

  public unreadSubmissionCount = 0;

  constructor(
    public authService: AuthService,
    private dashboardService: DashboardService
  ) { }

  ngOnInit(): void {
    this.loadUnreadCount();
  }

  loadUnreadCount(): void {
    this.dashboardService.getDashboardData().subscribe({
      next: (response) => {
        if (response.data && response.data.stats) {
          this.unreadSubmissionCount = response.data.stats.unreadSubmissionCount;
        }
      },
      error: (err) => {
        console.error('Failed to load unread submission count for layout.', err);
      }
    });
  }
}