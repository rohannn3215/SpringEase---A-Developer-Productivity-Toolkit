import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="isOpen" class="modal fade show d-block" tabindex="-1" style="background-color: rgba(15, 23, 42, 0.6); backdrop-filter: blur(4px);">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg" style="border-radius: 16px;">
          <div class="modal-header border-0 pb-0">
            <div class="d-flex align-items-center">
              <div class="rounded-circle p-3 me-3" [ngClass]="iconBgClass">
                <i [class]="iconClass" class="fs-4"></i>
              </div>
              <h5 class="modal-title fw-bold text-dark mb-0">{{ title }}</h5>
            </div>
            <button type="button" class="btn-close" (click)="cancel()"></button>
          </div>
          <div class="modal-body py-3 text-secondary">
            <p class="mb-0 fs-6">{{ message }}</p>
          </div>
          <div class="modal-footer border-0 pt-0">
            <button type="button" class="btn btn-light rounded-pill px-4 fw-medium" (click)="cancel()">
              {{ cancelText }}
            </button>
            <button 
              type="button" 
              class="btn rounded-pill px-4 fw-medium text-white" 
              [ngClass]="confirmBtnClass"
              [disabled]="loading"
              (click)="confirm()">
              <span *ngIf="loading" class="spinner-border spinner-border-sm me-2" role="status"></span>
              {{ confirmText }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ConfirmDialogComponent {
  @Input() isOpen = false;
  @Input() title = 'Confirm Action';
  @Input() message = 'Are you sure you want to proceed?';
  @Input() confirmText = 'Delete';
  @Input() cancelText = 'Cancel';
  @Input() type: 'danger' | 'warning' | 'info' = 'danger';
  @Input() loading = false;

  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  get iconBgClass(): string {
    switch (this.type) {
      case 'danger': return 'bg-danger-subtle text-danger';
      case 'warning': return 'bg-warning-subtle text-warning';
      case 'info': return 'bg-primary-subtle text-primary';
      default: return 'bg-danger-subtle text-danger';
    }
  }

  get iconClass(): string {
    switch (this.type) {
      case 'danger': return 'bi bi-trash3-fill';
      case 'warning': return 'bi bi-exclamation-triangle-fill';
      case 'info': return 'bi bi-question-circle-fill';
      default: return 'bi bi-trash3-fill';
    }
  }

  get confirmBtnClass(): string {
    switch (this.type) {
      case 'danger': return 'btn-danger';
      case 'warning': return 'btn-warning text-dark';
      case 'info': return 'btn-primary';
      default: return 'btn-danger';
    }
  }

  confirm(): void {
    this.confirmed.emit();
  }

  cancel(): void {
    this.cancelled.emit();
  }
}
