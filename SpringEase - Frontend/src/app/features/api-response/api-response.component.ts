import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { JsonViewerComponent } from '../../shared/components/json-viewer/json-viewer.component';

@Component({
  selector: 'app-api-response',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, JsonViewerComponent],
  template: `
    <app-page-header 
      title="API Response Starter" 
      subtitle="Standardized REST API Envelope Specification" 
      breadcrumb="API Response Demo">
    </app-page-header>

    <!-- Architecture Overview Card -->
    <div class="card border-0 shadow-sm rounded-4 bg-white p-4 p-md-5 mb-4">
      <div class="d-flex align-items-center mb-3">
        <div class="rounded-3 p-3 bg-info text-white me-3 shadow-xs">
          <i class="bi bi-code-square fs-3"></i>
        </div>
        <div>
          <h4 class="fw-bold text-dark mb-1">Standardized Response Format</h4>
          <p class="text-muted mb-0">Unified Spring Boot REST envelope across all endpoints</p>
        </div>
      </div>

      <p class="text-secondary fs-6">
        SpringEase guarantees that every HTTP REST endpoint returns a consistent JSON envelope 
        <code>ApiResponse&lt;T&gt;</code>. Frontends never need to guess if an API response contains raw data or an error string.
      </p>

      <div class="row g-3 mt-2">
        <div class="col-12 col-md-3">
          <div class="p-3 bg-light rounded-3 border border-secondary border-opacity-10">
            <small class="text-uppercase fw-bold text-primary fs-8">Field 1</small>
            <div class="fw-bold text-dark font-monospace">success: boolean</div>
            <small class="text-muted fs-8">Indicates if request succeeded</small>
          </div>
        </div>

        <div class="col-12 col-md-3">
          <div class="p-3 bg-light rounded-3 border border-secondary border-opacity-10">
            <small class="text-uppercase fw-bold text-primary fs-8">Field 2</small>
            <div class="fw-bold text-dark font-monospace">message: string</div>
            <small class="text-muted fs-8">User-facing status message</small>
          </div>
        </div>

        <div class="col-12 col-md-3">
          <div class="p-3 bg-light rounded-3 border border-secondary border-opacity-10">
            <small class="text-uppercase fw-bold text-primary fs-8">Field 3</small>
            <div class="fw-bold text-dark font-monospace">data: T</div>
            <small class="text-muted fs-8">Typed payload (DTO or Array)</small>
          </div>
        </div>

        <div class="col-12 col-md-3">
          <div class="p-3 bg-light rounded-3 border border-secondary border-opacity-10">
            <small class="text-uppercase fw-bold text-primary fs-8">Field 4</small>
            <div class="fw-bold text-dark font-monospace">status: number</div>
            <small class="text-muted fs-8">HTTP Status Code (200, 404, etc)</small>
          </div>
        </div>
      </div>
    </div>

    <!-- Interactive Simulator -->
    <div class="row g-4">
      <div class="col-12 col-lg-5">
        <div class="card border-0 shadow-sm rounded-4 bg-white p-4 h-100">
          <h5 class="fw-bold text-dark mb-3">Response Mode Simulator</h5>
          <p class="text-muted fs-7 mb-4">
            Click the buttons below to switch between simulated Success (200 OK) and Error (404 Not Found) payloads returned by Spring Boot.
          </p>

          <div class="d-grid gap-3">
            <button 
              type="button" 
              class="btn btn-lg py-3 rounded-3 text-start d-flex align-items-center justify-content-between"
              [ngClass]="activeTab === 'success' ? 'btn-success shadow-sm' : 'btn-outline-success'"
              (click)="showSuccess()">
              <div>
                <div class="fw-bold">Show Success Response</div>
                <small class="opacity-75">HTTP 200 OK • Employee Payload</small>
              </div>
              <i class="bi bi-check-circle-fill fs-4"></i>
            </button>

            <button 
              type="button" 
              class="btn btn-lg py-3 rounded-3 text-start d-flex align-items-center justify-content-between"
              [ngClass]="activeTab === 'error' ? 'btn-danger shadow-sm' : 'btn-outline-danger'"
              (click)="showError()">
              <div>
                <div class="fw-bold">Show Error Response</div>
                <small class="opacity-75">HTTP 404 Not Found • Null Data Payload</small>
              </div>
              <i class="bi bi-exclamation-octagon-fill fs-4"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="col-12 col-lg-7">
        <div class="card border-0 shadow-sm rounded-4 bg-white p-4">
          <h5 class="fw-bold text-dark mb-3">Live JSON Output</h5>
          
          <app-json-viewer 
            [data]="currentResponse" 
            [title]="activeTab === 'success' ? 'GET /api/employees/1' : 'GET /api/employees/9999'" 
            [badge]="activeTab === 'success' ? 'HTTP 200 OK' : 'HTTP 404 NOT FOUND'"
            [badgeClass]="activeTab === 'success' ? 'bg-success' : 'bg-danger'">
          </app-json-viewer>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .fs-7 { font-size: 0.85rem; }
    .fs-8 { font-size: 0.72rem; }
  `]
})
export class ApiResponseComponent {
  activeTab: 'success' | 'error' = 'success';

  successPayload = {
    success: true,
    message: "Employee retrieved successfully",
    data: {
      id: 1,
      name: "Rahul Sharma",
      department: "IT"
    },
    timestamp: "2026-08-24T10:30:00",
    status: 200
  };

  errorPayload = {
    success: false,
    message: "Employee not found",
    data: null,
    timestamp: "2026-08-24T10:30:00",
    status: 404
  };

  currentResponse: any = this.successPayload;

  showSuccess(): void {
    this.activeTab = 'success';
    this.currentResponse = this.successPayload;
  }

  showError(): void {
    this.activeTab = 'error';
    this.currentResponse = this.errorPayload;
  }
}
