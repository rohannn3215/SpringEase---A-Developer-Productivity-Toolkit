import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, ToastMessage } from '../../../core/services/notification.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 1080;">
      <div 
        *ngFor="let toast of notificationService.toasts$ | async" 
        class="toast show shadow-lg mb-2 text-white border-0 animate-toast" 
        [ngClass]="getBgClass(toast.type)"
        role="alert">
        <div class="toast-header bg-transparent text-white border-bottom border-light border-opacity-25">
          <i [class]="getIconClass(toast.type)" class="me-2 fs-5"></i>
          <strong class="me-auto fs-6">{{ toast.title }}</strong>
          <small class="text-white-50 ms-2">just now</small>
          <button 
            type="button" 
            class="btn-close btn-close-white ms-2" 
            (click)="notificationService.remove(toast.id)">
          </button>
        </div>
        <div class="toast-body py-2">
          {{ toast.message }}
        </div>
      </div>
    </div>
  `,
  styles: [`
    .toast {
      min-width: 320px;
      backdrop-filter: blur(10px);
      border-radius: 12px;
      overflow: hidden;
    }
    .animate-toast {
      animation: slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes slideInRight {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `]
})
export class ToastContainerComponent {
  public notificationService = inject(NotificationService);

  getBgClass(type: ToastMessage['type']): string {
    switch (type) {
      case 'success': return 'bg-success bg-gradient';
      case 'danger': return 'bg-danger bg-gradient';
      case 'warning': return 'bg-warning text-dark bg-gradient';
      case 'info': return 'bg-primary bg-gradient';
      default: return 'bg-secondary';
    }
  }

  getIconClass(type: ToastMessage['type']): string {
    switch (type) {
      case 'success': return 'bi bi-check-circle-fill';
      case 'danger': return 'bi bi-exclamation-octagon-fill';
      case 'warning': return 'bi bi-exclamation-triangle-fill';
      case 'info': return 'bi bi-info-circle-fill';
      default: return 'bi bi-bell-fill';
    }
  }
}
