import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="text-center py-5 px-3 rounded-4 bg-light border border-dashed border-2">
      <div class="rounded-circle bg-white shadow-sm p-4 d-inline-flex mb-3">
        <i [class]="iconClass" class="text-primary display-5"></i>
      </div>
      <h5 class="fw-bold text-dark mb-1">{{ title }}</h5>
      <p class="text-muted mb-4 max-w-400 mx-auto fs-6">{{ message }}</p>
      <button 
        *ngIf="actionLabel" 
        class="btn btn-primary rounded-pill px-4 shadow-sm fw-semibold"
        (click)="actionClicked.emit()">
        <i *ngIf="actionIcon" [class]="actionIcon" class="me-2"></i>
        {{ actionLabel }}
      </button>
    </div>
  `,
  styles: [`
    .max-w-400 { max-width: 400px; }
  `]
})
export class EmptyStateComponent {
  @Input() iconClass = 'bi bi-folder-x';
  @Input() title = 'No records found';
  @Input() message = 'There are no items to display at this time.';
  @Input() actionLabel?: string;
  @Input() actionIcon?: string;

  @Output() actionClicked = new EventEmitter<void>();
}
