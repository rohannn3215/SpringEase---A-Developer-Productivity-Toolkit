import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="d-flex flex-column align-items-center justify-content-center py-5" [ngClass]="{ 'h-100': fullHeight }">
      <div class="spinner-grow text-primary mb-3" style="width: 3rem; height: 3rem;" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="text-muted fw-medium fs-6 mb-0">{{ message }}</p>
    </div>
  `
})
export class LoadingSpinnerComponent {
  @Input() message = 'Loading content...';
  @Input() fullHeight = false;
}
