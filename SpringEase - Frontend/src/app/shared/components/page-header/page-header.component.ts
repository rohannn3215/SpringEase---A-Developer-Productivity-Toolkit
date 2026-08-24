import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-4 pb-2 border-bottom">
      <div class="mb-3 mb-md-0">
        <nav aria-label="breadcrumb" *ngIf="breadcrumb">
          <ol class="breadcrumb mb-1 fs-7">
            <li class="breadcrumb-item text-primary"><i class="bi bi-house-door-fill me-1"></i>SpringEase</li>
            <li class="breadcrumb-item active" aria-current="page">{{ breadcrumb }}</li>
          </ol>
        </nav>
        <h2 class="h3 fw-bold text-dark mb-1 tracking-tight">{{ title }}</h2>
        <p *ngIf="subtitle" class="text-muted mb-0 fs-6">{{ subtitle }}</p>
      </div>
      <div class="d-flex gap-2">
        <ng-content></ng-content>
      </div>
    </div>
  `
})
export class PageHeaderComponent {
  @Input() title = '';
  @Input() subtitle?: string;
  @Input() breadcrumb?: string;
}
