import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DashboardService } from '../../core/services/dashboard.service';
import { ActivityLog, DashboardStats } from '../../core/models/dashboard.model';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, PageHeaderComponent, LoadingSpinnerComponent],
  template: `
    <app-page-header 
      title="SpringEase Dashboard" 
      subtitle="Developer Productivity Toolkit for Spring Boot" 
      breadcrumb="Dashboard">
      <button class="btn btn-primary rounded-pill px-3 shadow-xs font-monospace fs-7" (click)="refreshData()">
        <i class="bi bi-arrow-clockwise me-1" [class.spin]="loading"></i> Refresh Stats
      </button>
    </app-page-header>

    <!-- Metrics Cards Overview -->
    <div class="row g-3 mb-4" *ngIf="stats">
      <div class="col-12 col-sm-6 col-xl-3">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white h-100 position-relative overflow-hidden hover-card">
          <div class="d-flex align-items-center justify-content-between">
            <div>
              <span class="text-muted fw-semibold fs-7 d-block mb-1">Total Employees</span>
              <h3 class="fw-bold text-dark mb-0">{{ stats.totalEmployees }}</h3>
            </div>
            <div class="rounded-3 p-3 bg-primary-subtle text-primary">
              <i class="bi bi-people-fill fs-3"></i>
            </div>
          </div>
          <div class="mt-3 fs-8 text-success d-flex align-items-center">
            <i class="bi bi-graph-up-arrow me-1"></i>
            <span>+12% growth this month</span>
          </div>
        </div>
      </div>

      <div class="col-12 col-sm-6 col-xl-3">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white h-100 position-relative overflow-hidden hover-card">
          <div class="d-flex align-items-center justify-content-between">
            <div>
              <span class="text-muted fw-semibold fs-7 d-block mb-1">Imported Records</span>
              <h3 class="fw-bold text-dark mb-0">{{ stats.importedRecords }}</h3>
            </div>
            <div class="rounded-3 p-3 bg-success-subtle text-success">
              <i class="bi bi-file-earmark-excel-fill fs-3"></i>
            </div>
          </div>
          <div class="mt-3 fs-8 text-success d-flex align-items-center">
            <i class="bi bi-check-circle-fill me-1"></i>
            <span>98.4% validation pass rate</span>
          </div>
        </div>
      </div>

      <div class="col-12 col-sm-6 col-xl-3">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white h-100 position-relative overflow-hidden hover-card">
          <div class="d-flex align-items-center justify-content-between">
            <div>
              <span class="text-muted fw-semibold fs-7 d-block mb-1">Generated Reports</span>
              <h3 class="fw-bold text-dark mb-0">{{ stats.generatedReports }}</h3>
            </div>
            <div class="rounded-3 p-3 bg-danger-subtle text-danger">
              <i class="bi bi-file-earmark-pdf-fill fs-3"></i>
            </div>
          </div>
          <div class="mt-3 fs-8 text-muted d-flex align-items-center">
            <i class="bi bi-clock-history me-1"></i>
            <span>Instant PDF Rendering</span>
          </div>
        </div>
      </div>

      <div class="col-12 col-sm-6 col-xl-3">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white h-100 position-relative overflow-hidden hover-card">
          <div class="d-flex align-items-center justify-content-between">
            <div>
              <span class="text-muted fw-semibold fs-7 d-block mb-1">Successful API Requests</span>
              <h3 class="fw-bold text-dark mb-0">{{ stats.successfulApiRequests }}</h3>
            </div>
            <div class="rounded-3 p-3 bg-info-subtle text-info">
              <i class="bi bi-cpu-fill fs-3"></i>
            </div>
          </div>
          <div class="mt-3 fs-8 text-info d-flex align-items-center">
            <i class="bi bi-shield-check me-1"></i>
            <span>Standard ApiResponse Format</span>
          </div>
        </div>
      </div>
    </div>

    <!-- SpringEase Capabilities Grid -->
    <h4 class="fw-bold text-dark mb-3 mt-4">Toolkit Capabilities</h4>

    <div class="row g-4 mb-5">
      <!-- 1. Authentication Starter -->
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm rounded-4 h-100 bg-white p-4 d-flex flex-column hover-lift">
          <div class="d-flex align-items-center mb-3">
            <div class="rounded-3 p-3 bg-primary text-white me-3 shadow-xs">
              <i class="bi bi-shield-lock-fill fs-4"></i>
            </div>
            <div>
              <h5 class="fw-bold text-dark mb-0">Authentication</h5>
              <small class="text-muted">Security & Access</small>
            </div>
          </div>
          <p class="text-secondary fs-7 flex-grow-1">
            Pre-built Spring Boot JWT authentication handler with Token Storage Service, Auth Guards, and Bearer HTTP Interceptor.
          </p>
          <ul class="list-unstyled fs-7 mb-4">
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-primary me-2"></i> Registration & Login flow</li>
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-primary me-2"></i> JWT Bearer Interceptor</li>
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-primary me-2"></i> Role & Token state guards</li>
          </ul>
          <a routerLink="/login" class="btn btn-outline-primary rounded-pill w-100 fw-semibold fs-7">
            Demo Auth Features <i class="bi bi-arrow-right ms-1"></i>
          </a>
        </div>
      </div>

      <!-- 2. Validation Starter -->
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm rounded-4 h-100 bg-white p-4 d-flex flex-column hover-lift">
          <div class="d-flex align-items-center mb-3">
            <div class="rounded-3 p-3 bg-warning text-dark me-3 shadow-xs">
              <i class="bi bi-check-all fs-4"></i>
            </div>
            <div>
              <h5 class="fw-bold text-dark mb-0">Validation Starter</h5>
              <small class="text-muted">DTO Constraints</small>
            </div>
          </div>
          <p class="text-secondary fs-7 flex-grow-1">
            Declarative client and server validation matching Spring Boot Bean Validation (<code>&#64;NotBlank</code>, <code>&#64;Email</code>, <code>&#64;Pattern</code>).
          </p>
          <ul class="list-unstyled fs-7 mb-4">
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-warning me-2"></i> Required field validation</li>
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-warning me-2"></i> Strong password regex</li>
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-warning me-2"></i> Standard 400 error payload</li>
          </ul>
          <a routerLink="/validation" class="btn btn-outline-warning text-dark rounded-pill w-100 fw-semibold fs-7">
            Interactive Demo <i class="bi bi-arrow-right ms-1"></i>
          </a>
        </div>
      </div>

      <!-- 3. API Response Starter -->
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm rounded-4 h-100 bg-white p-4 d-flex flex-column hover-lift">
          <div class="d-flex align-items-center mb-3">
            <div class="rounded-3 p-3 bg-info text-white me-3 shadow-xs">
              <i class="bi bi-code-square fs-4"></i>
            </div>
            <div>
              <h5 class="fw-bold text-dark mb-0">API Response Starter</h5>
              <small class="text-muted">Standard REST Wrapper</small>
            </div>
          </div>
          <p class="text-secondary fs-7 flex-grow-1">
            Standardized JSON envelope wrapper for uniform success and error responses across all Spring Boot endpoints.
          </p>
          <ul class="list-unstyled fs-7 mb-4">
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-info me-2"></i> <code>ApiResponse&lt;T&gt;</code> envelope</li>
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-info me-2"></i> Status code & timestamp</li>
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-info me-2"></i> Interactive JSON Inspector</li>
          </ul>
          <a routerLink="/api-response" class="btn btn-outline-info rounded-pill w-100 fw-semibold fs-7">
            Explore JSON Formats <i class="bi bi-arrow-right ms-1"></i>
          </a>
        </div>
      </div>

      <!-- 4. PDF Generator Starter -->
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm rounded-4 h-100 bg-white p-4 d-flex flex-column hover-lift">
          <div class="d-flex align-items-center mb-3">
            <div class="rounded-3 p-3 bg-danger text-white me-3 shadow-xs">
              <i class="bi bi-file-earmark-pdf-fill fs-4"></i>
            </div>
            <div>
              <h5 class="fw-bold text-dark mb-0">PDF Generator</h5>
              <small class="text-muted">Dynamic Document Engine</small>
            </div>
          </div>
          <p class="text-secondary fs-7 flex-grow-1">
            Generate pixel-perfect PDF documents, invoices, certificates, and reports dynamically from application data.
          </p>
          <ul class="list-unstyled fs-7 mb-4">
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-danger me-2"></i> Employee Reports & Invoices</li>
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-danger me-2"></i> Certificate & Receipt generation</li>
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-danger me-2"></i> Preview & Download support</li>
          </ul>
          <a routerLink="/pdf-generator" class="btn btn-outline-danger rounded-pill w-100 fw-semibold fs-7">
            Generate PDF <i class="bi bi-arrow-right ms-1"></i>
          </a>
        </div>
      </div>

      <!-- 5. Excel Import Starter -->
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm rounded-4 h-100 bg-white p-4 d-flex flex-column hover-lift">
          <div class="d-flex align-items-center mb-3">
            <div class="rounded-3 p-3 bg-success text-white me-3 shadow-xs">
              <i class="bi bi-file-earmark-excel-fill fs-4"></i>
            </div>
            <div>
              <h5 class="fw-bold text-dark mb-0">Excel Import</h5>
              <small class="text-muted">Bulk Data Parser</small>
            </div>
          </div>
          <p class="text-secondary fs-7 flex-grow-1">
            Drag-and-drop <code>.xlsx</code> bulk import engine with row-by-row validation, error reporting, and preview.
          </p>
          <ul class="list-unstyled fs-7 mb-4">
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-success me-2"></i> Drag & Drop upload zone</li>
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-success me-2"></i> Valid vs. Invalid row breakdown</li>
            <li class="mb-1 text-muted"><i class="bi bi-check2 text-success me-2"></i> Direct Employee table import</li>
          </ul>
          <a routerLink="/excel-import" class="btn btn-outline-success rounded-pill w-100 fw-semibold fs-7">
            Upload Excel File <i class="bi bi-arrow-right ms-1"></i>
          </a>
        </div>
      </div>

      <!-- Demo App Link Card -->
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm rounded-4 h-100 bg-dark text-white p-4 d-flex flex-column hover-lift position-relative overflow-hidden">
          <div class="d-flex align-items-center mb-3">
            <div class="rounded-3 p-3 bg-white text-dark me-3 shadow-xs">
              <i class="bi bi-box-seam-fill fs-4 text-primary"></i>
            </div>
            <div>
              <h5 class="fw-bold text-white mb-0">Employee CRUD</h5>
              <small class="text-white-50">Main Demo Application</small>
            </div>
          </div>
          <p class="text-white-50 fs-7 flex-grow-1">
            The flagship demonstration application showcasing full CRUD operations, pagination, search filters, and reactive forms.
          </p>
          <a routerLink="/employees" class="btn btn-light text-dark rounded-pill w-100 fw-bold fs-7 mt-auto">
            Manage Employees <i class="bi bi-arrow-right ms-1"></i>
          </a>
        </div>
      </div>
    </div>

    <!-- Recent Activity Log Section -->
    <div class="card border-0 shadow-sm rounded-4 bg-white p-4">
      <div class="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h5 class="fw-bold text-dark mb-0">Recent Activity</h5>
          <small class="text-muted">Live audit events across SpringEase starters</small>
        </div>
        <span class="badge bg-light text-dark border">Real-time Feed</span>
      </div>

      <app-loading-spinner *ngIf="loading" message="Loading activities..."></app-loading-spinner>

      <div *ngIf="!loading && activities.length > 0" class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light fs-7">
            <tr>
              <th scope="col">Event / Action</th>
              <th scope="col">Category</th>
              <th scope="col">User</th>
              <th scope="col">Time</th>
              <th scope="col" class="text-end">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let act of activities">
              <td class="fw-semibold text-dark fs-7">
                <i [class]="getCategoryIcon(act.type)" class="me-2"></i>
                {{ act.action }}
              </td>
              <td>
                <span class="badge" [ngClass]="getCategoryBadge(act.type)">{{ act.type | uppercase }}</span>
              </td>
              <td class="text-secondary fs-7">{{ act.user }}</td>
              <td class="text-muted fs-7">{{ act.timestamp }}</td>
              <td class="text-end">
                <span class="badge rounded-pill bg-success-subtle text-success border border-success-subtle px-3 py-1">
                  <i class="bi bi-check-circle me-1"></i> Successful
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .hover-card {
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .hover-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08) !important;
    }
    .hover-lift {
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }
    .hover-lift:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12) !important;
    }
    .fs-7 { font-size: 0.85rem; }
    .fs-8 { font-size: 0.75rem; }
    .spin {
      animation: spin 1s linear infinite;
    }
    @keyframes spin { 100% { transform: rotate(360deg); } }
  `]
})
export class DashboardComponent implements OnInit {
  private dashboardService = inject(DashboardService);

  stats: DashboardStats | null = null;
  activities: ActivityLog[] = [];
  loading = false;

  ngOnInit(): void {
    this.refreshData();
  }

  refreshData(): void {
    this.loading = true;
    this.dashboardService.getDashboardStats().subscribe(res => {
      this.stats = res.data;
    });

    this.dashboardService.getRecentActivities().subscribe(res => {
      this.activities = res.data;
      this.loading = false;
    });
  }

  getCategoryIcon(type: ActivityLog['type']): string {
    switch (type) {
      case 'auth': return 'bi bi-shield-lock-fill text-primary';
      case 'import': return 'bi bi-file-earmark-excel-fill text-success';
      case 'pdf': return 'bi bi-file-earmark-pdf-fill text-danger';
      case 'validation': return 'bi bi-shield-check text-warning';
      case 'employee': return 'bi bi-person-fill text-info';
      default: return 'bi bi-bell-fill';
    }
  }

  getCategoryBadge(type: ActivityLog['type']): string {
    switch (type) {
      case 'auth': return 'bg-primary-subtle text-primary';
      case 'import': return 'bg-success-subtle text-success';
      case 'pdf': return 'bg-danger-subtle text-danger';
      case 'validation': return 'bg-warning-subtle text-warning';
      case 'employee': return 'bg-info-subtle text-info';
      default: return 'bg-secondary-subtle text-secondary';
    }
  }
}
