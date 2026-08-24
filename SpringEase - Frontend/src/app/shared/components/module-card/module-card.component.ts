import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SpringEaseModule } from '../../../core/models/module.model';

@Component({
  selector: 'app-module-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="card border border-slate-200 shadow-sm rounded-3 bg-white h-100 p-4 d-flex flex-column hover-lift">
      <!-- Card Header -->
      <div class="d-flex align-items-center justify-content-between mb-3">
        <span class="badge font-monospace" [ngClass]="getCategoryBadgeClass(module.category)">
          {{ module.category }}
        </span>
        <span class="badge bg-light text-muted border font-monospace fs-8">
          v{{ module.version }}
        </span>
      </div>

      <!-- Title & Name -->
      <h5 class="fw-bold text-dark font-monospace mb-1 tracking-tight">
        <a [routerLink]="['/modules', module.id]" class="text-decoration-none text-dark hover-primary">
          {{ module.name }}
        </a>
      </h5>
      <div class="text-muted fs-7 mb-3 fw-medium">{{ module.title }}</div>

      <!-- Short Description -->
      <p class="text-secondary fs-7 flex-grow-1 mb-4">
        {{ module.shortDescription }}
      </p>

      <!-- Technology Tags -->
      <div class="d-flex flex-wrap gap-1 mb-4">
        <span *ngFor="let tag of module.tags" class="badge bg-slate-100 text-slate-700 border border-slate-200 font-monospace fs-8 fw-normal">
          {{ tag }}
        </span>
      </div>

      <!-- Action Link -->
      <div class="pt-3 border-top d-flex align-items-center justify-content-between">
        <small class="text-muted fs-8 font-monospace me-2">com.springease</small>
        <a [routerLink]="['/modules', module.id]" class="btn btn-sm btn-outline-primary rounded-pill px-3 fw-semibold fs-7">
          View Module <i class="bi bi-arrow-right ms-1"></i>
        </a>
      </div>
    </div>
  `,
  styles: [`
    .hover-lift {
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .hover-lift:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08) !important;
      border-color: #cbd5e1 !important;
    }
    .hover-primary:hover {
      color: #0d6efd !important;
    }
    .bg-slate-100 { background-color: #f1f5f9; }
    .text-slate-700 { color: #334155; }
    .border-slate-200 { border-color: #e2e8f0; }
    .fs-7 { font-size: 0.85rem; }
    .fs-8 { font-size: 0.72rem; }
  `]
})
export class ModuleCardComponent {
  @Input() module!: SpringEaseModule;

  getCategoryBadgeClass(category: string): string {
    switch (category) {
      case 'Security': return 'bg-primary-subtle text-primary border border-primary-subtle';
      case 'Validation': return 'bg-warning-subtle text-warning-emphasis border border-warning-subtle';
      case 'API': return 'bg-info-subtle text-info border border-info-subtle';
      case 'PDF': return 'bg-danger-subtle text-danger border border-danger-subtle';
      case 'Excel': return 'bg-success-subtle text-success border border-success-subtle';
      default: return 'bg-secondary-subtle text-secondary';
    }
  }
}
