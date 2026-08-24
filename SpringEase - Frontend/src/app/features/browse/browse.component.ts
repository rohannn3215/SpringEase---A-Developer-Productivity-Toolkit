import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModuleService } from '../../core/services/module.service';
import { ModuleCategory, SpringEaseModule } from '../../core/models/module.model';
import { ModuleCardComponent } from '../../shared/components/module-card/module-card.component';

@Component({
  selector: 'app-browse',
  standalone: true,
  imports: [CommonModule, FormsModule, ModuleCardComponent],
  template: `
    <div class="bg-white border-bottom py-5">
      <div class="container max-mw-1200">
        <div class="row align-items-center justify-content-between">
          <div class="col-12 col-md-7 mb-3 mb-md-0">
            <nav aria-label="breadcrumb" class="mb-2">
              <ol class="breadcrumb font-monospace fs-8 mb-0">
                <li class="breadcrumb-item"><a routerLink="/" class="text-decoration-none">SpringEase</a></li>
                <li class="breadcrumb-item active">Browse Toolkit</li>
              </ol>
            </nav>
            <h1 class="h2 fw-extrabold text-dark font-monospace tracking-tight mb-1">Browse SpringEase Toolkit</h1>
            <p class="text-muted fs-6 mb-0">Explore reusable Spring Boot starters for enterprise Java applications.</p>
          </div>
          <div class="col-12 col-md-5 text-md-end text-muted font-monospace fs-8">
            Showing <strong class="text-dark fs-7">{{ filteredModules.length }}</strong> starters in catalog
          </div>
        </div>

        <!-- Search Bar & Filters -->
        <div class="mt-4 pt-3 border-top">
          <div class="row g-3 align-items-center">
            <!-- Search Input -->
            <div class="col-12 col-md-6 col-lg-5">
              <div class="input-group">
                <span class="input-group-text bg-light border-end-0 text-muted">
                  <i class="bi bi-search"></i>
                </span>
                <input 
                  type="text" 
                  class="form-control bg-light border-start-0 font-monospace fs-7" 
                  placeholder="Search modules by name, keyword, or tag..." 
                  [(ngModel)]="searchQuery" 
                  (ngModelChange)="onFilterChange()">
                <button *ngIf="searchQuery" class="btn btn-light border-start-0" (click)="searchQuery = ''; onFilterChange()">
                  <i class="bi bi-x"></i>
                </button>
              </div>
            </div>

            <!-- Category Filter Tabs -->
            <div class="col-12 col-md-6 col-lg-7">
              <div class="d-flex flex-wrap gap-2 justify-content-md-end">
                <button 
                  *ngFor="let cat of categories" 
                  type="button" 
                  class="btn btn-sm rounded-pill font-monospace px-3 py-1.5 fs-8"
                  [ngClass]="selectedCategory === cat ? 'btn-dark shadow-xs fw-bold' : 'btn-outline-secondary'"
                  (click)="selectCategory(cat)">
                  {{ cat }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Catalog Modules Grid -->
    <div class="py-5">
      <div class="container max-mw-1200">
        <div *ngIf="filteredModules.length > 0" class="row g-4">
          <div *ngFor="let module of filteredModules" class="col-12 col-md-6 col-lg-4">
            <app-module-card [module]="module"></app-module-card>
          </div>
        </div>

        <!-- Empty Search Result -->
        <div *ngIf="filteredModules.length === 0" class="text-center py-5 px-3 rounded-4 bg-white border border-dashed my-4">
          <div class="rounded-circle bg-light p-4 d-inline-flex mb-3">
            <i class="bi bi-search text-muted display-6"></i>
          </div>
          <h5 class="fw-bold text-dark font-monospace mb-1">No starters found</h5>
          <p class="text-muted fs-7 max-w-400 mx-auto mb-4">No SpringEase module matching "{{ searchQuery }}" was found in category "{{ selectedCategory }}".</p>
          <button class="btn btn-outline-dark rounded-pill px-4 font-monospace fs-7" (click)="resetFilters()">
            Reset Search Filters
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .max-mw-1200 { max-width: 1200px; }
    .max-w-400 { max-width: 400px; }
    .fs-7 { font-size: 0.88rem; }
    .fs-8 { font-size: 0.75rem; }
    .fw-extrabold { font-weight: 800; }
  `]
})
export class BrowseComponent implements OnInit {
  private moduleService = inject(ModuleService);

  allModules: SpringEaseModule[] = [];
  filteredModules: SpringEaseModule[] = [];

  searchQuery = '';
  selectedCategory: ModuleCategory = 'All';

  categories: ModuleCategory[] = ['All', 'Security', 'Validation', 'API', 'PDF', 'Excel'];

  ngOnInit(): void {
    this.moduleService.getModules().subscribe(list => {
      this.allModules = list;
      this.applyFilter();
    });
  }

  selectCategory(cat: ModuleCategory): void {
    this.selectedCategory = cat;
    this.applyFilter();
  }

  onFilterChange(): void {
    this.applyFilter();
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = 'All';
    this.applyFilter();
  }

  applyFilter(): void {
    let result = [...this.allModules];

    if (this.selectedCategory !== 'All') {
      result = result.filter(m => m.category === this.selectedCategory);
    }

    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase().trim();
      result = result.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.title.toLowerCase().includes(q) ||
        m.shortDescription.toLowerCase().includes(q) ||
        m.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    this.filteredModules = result;
  }
}
