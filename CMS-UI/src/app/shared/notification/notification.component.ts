import { Component, OnInit } from '@angular/core';
import { Notification, NotificationService } from '../../core/services/notification.service';
import { animate, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-notification',
  standalone: false,
  templateUrl: './notification.component.html',
  animations: [
    trigger('slideInOut', [
      transition(':enter', [
        style({ transform: 'translateY(-100%)', opacity: 0 }),
        animate('300ms ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ transform: 'translateY(-100%)', opacity: 0 }))
      ])
    ])
  ]
})
export class NotificationComponent implements OnInit {
  notification: Notification | null = null;

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.notificationService.notification$.subscribe(notification => {
      this.notification = notification;
      // Automatically hide the notification after a few seconds
      setTimeout(() => this.notification = null, 5000);
    });
  }

  get bgColorClass(): string {
    if (!this.notification) return '';
    return this.notification.type === 'success' ? 'bg-green-500' : 'bg-red-500';
  }

  close(): void {
    this.notification = null;
  }
}