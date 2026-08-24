import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PdfService } from '../../core/services/pdf.service';
import { NotificationService } from '../../core/services/notification.service';
import { PdfRequest, PdfResponse, ReportType } from '../../core/models/pdf.model';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-pdf-generator',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageHeaderComponent, LoadingSpinnerComponent],
  template: `
    <app-page-header 
      title="PDF Generator Starter" 
      subtitle="Automated PDF Document Engine for Certificates, Invoices, Reports & Receipts" 
      breadcrumb="PDF Generator">
    </app-page-header>

    <div class="row g-4">
      <!-- Options Configuration Form -->
      <div class="col-12 col-lg-6">
        <div class="card border-0 shadow-sm rounded-4 bg-white p-4 p-md-5">
          <div class="d-flex align-items-center mb-4 pb-3 border-bottom">
            <div class="rounded-circle bg-danger-subtle text-danger p-3 me-3">
              <i class="bi bi-file-earmark-pdf-fill fs-4"></i>
            </div>
            <div>
              <h5 class="fw-bold text-dark mb-0">Generate Document</h5>
              <small class="text-muted">Configure PDF parameters & metadata</small>
            </div>
          </div>

          <form [formGroup]="pdfForm">
            <!-- Report Type Dropdown -->
            <div class="mb-3">
              <label for="reportType" class="form-label fw-semibold text-dark fs-7">Report Type</label>
              <select id="reportType" formControlName="reportType" class="form-select bg-light">
                <option value="Employee Report">Employee Report</option>
                <option value="Invoice">Invoice</option>
                <option value="Certificate">Certificate</option>
                <option value="Receipt">Receipt</option>
              </select>
            </div>

            <!-- Date Range -->
            <div class="row g-3 mb-3">
              <div class="col-6">
                <label for="dateFrom" class="form-label fw-semibold text-dark fs-7">Date From</label>
                <input type="date" id="dateFrom" formControlName="dateFrom" class="form-control bg-light">
              </div>
              <div class="col-6">
                <label for="dateTo" class="form-label fw-semibold text-dark fs-7">Date To</label>
                <input type="date" id="dateTo" formControlName="dateTo" class="form-control bg-light">
              </div>
            </div>

            <!-- Recipient / Target Name -->
            <div class="mb-3">
              <label for="recipientName" class="form-label fw-semibold text-dark fs-7">Recipient / Employee Name</label>
              <input type="text" id="recipientName" formControlName="recipientName" class="form-control bg-light" placeholder="e.g. Rahul Sharma">
            </div>

            <!-- Department Selection -->
            <div class="mb-4">
              <label for="department" class="form-label fw-semibold text-dark fs-7">Department Filter</label>
              <select id="department" formControlName="department" class="form-select bg-light">
                <option value="All Departments">All Departments</option>
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
              </select>
            </div>

            <!-- Buttons Action Bar -->
            <div class="d-flex flex-wrap gap-2">
              <button 
                type="button" 
                class="btn btn-outline-primary rounded-pill px-3 fw-semibold fs-7" 
                (click)="onPreview()">
                <i class="bi bi-eye me-1"></i> Preview Report
              </button>

              <button 
                type="button" 
                class="btn btn-danger rounded-pill px-4 fw-bold shadow-xs fs-7" 
                [disabled]="loading"
                (click)="onGenerate()">
                <span *ngIf="loading" class="spinner-border spinner-border-sm me-2" role="status"></span>
                <i *ngIf="!loading" class="bi bi-gear-wide-connected me-1"></i>
                Generate PDF
              </button>

              <button 
                *ngIf="generatedPdf" 
                type="button" 
                class="btn btn-success rounded-pill px-3 fw-semibold fs-7 ms-auto" 
                (click)="onDownload()">
                <i class="bi bi-download me-1"></i> Download PDF
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Preview Window -->
      <div class="col-12 col-lg-6">
        <div class="card border-0 shadow-sm rounded-4 bg-white p-4 h-100 d-flex flex-column">
          <div class="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
            <h5 class="fw-bold text-dark mb-0">Document Live Preview</h5>
            <span *ngIf="generatedPdf" class="badge bg-success-subtle text-success border border-success-subtle">
              Ready for Download
            </span>
          </div>

          <div *ngIf="!previewContent && !generatedPdf && !loading" class="flex-grow-1 d-flex flex-column align-items-center justify-content-center py-5 text-center bg-light rounded-4 border border-dashed">
            <i class="bi bi-file-earmark-pdf text-muted display-3 mb-2 opacity-50"></i>
            <h6 class="fw-bold text-dark">No Document Generated Yet</h6>
            <p class="text-muted fs-7 max-w-300">Select parameters on the left and click "Generate PDF" or "Preview Report".</p>
          </div>

          <app-loading-spinner *ngIf="loading" message="Rendering SpringEase PDF document..."></app-loading-spinner>

          <!-- Mock Document Preview Container -->
          <div *ngIf="previewContent && !loading" class="flex-grow-1 p-4 bg-dark text-light rounded-4 font-monospace overflow-auto border" style="max-height: 450px;">
            <div class="d-flex justify-content-between border-bottom border-secondary pb-2 mb-3">
              <span class="fw-bold text-danger">SPRINGEASE PDF GENERATOR</span>
              <small class="text-muted">STATUS: PREVIEW READY</small>
            </div>
            <pre class="text-light mb-0" style="white-space: pre-wrap; font-family: monospace;">{{ previewContent }}</pre>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .fs-7 { font-size: 0.85rem; }
    .max-w-300 { max-width: 300px; }
  `]
})
export class PdfGeneratorComponent {
  private fb = inject(FormBuilder);
  private pdfService = inject(PdfService);
  private notificationService = inject(NotificationService);

  pdfForm: FormGroup;
  loading = false;
  previewContent = '';
  generatedPdf: PdfResponse | null = null;

  constructor() {
    this.pdfForm = this.fb.group({
      reportType: ['Employee Report' as ReportType, [Validators.required]],
      dateFrom: ['2026-01-01'],
      dateTo: ['2026-08-24'],
      recipientName: ['Rahul Sharma'],
      department: ['IT']
    });
  }

  onPreview(): void {
    const val = this.pdfForm.value;
    this.previewContent = `=====================================================
            SPRINGEASE OFFICIAL DOCUMENT PREVIEW
=====================================================
Document Type  : ${val.reportType}
Recipient      : ${val.recipientName || 'System Admin'}
Department     : ${val.department}
Date Interval  : ${val.dateFrom} to ${val.dateTo}
Engine         : SpringEase PDF Generator v1.0
=====================================================

1. EXECUTIVE SUMMARY
   This report was dynamically produced using SpringEase PDF 
   Starter capability connected to Spring Boot REST APIs.

2. DETAILS & METRICS
   - Total Employees Audited : 24 Records
   - Data Compliance Status   : Verified Valid
   - Cryptographic Hash       : e3b0c44298fc1c149afbf4c8996fb924

3. AUTHORIZATION
   Issued by SpringEase Developer Productivity Toolkit.`;
    
    this.notificationService.info('Preview Updated', 'Document preview rendered below.');
  }

  onGenerate(): void {
    this.loading = true;
    this.generatedPdf = null;
    this.onPreview();

    this.pdfService.generateReport(this.pdfForm.value).subscribe({
      next: (res) => {
        this.loading = false;
        this.generatedPdf = res.data;
        this.notificationService.success('PDF Generated!', res.message);
      },
      error: () => {
        this.loading = false;
        this.notificationService.error('Error', 'Failed to generate PDF');
      }
    });
  }

  onDownload(): void {
    if (!this.generatedPdf) return;

    this.pdfService.getReport(this.generatedPdf.fileName).subscribe((blob) => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = this.generatedPdf?.fileName || 'report.pdf';
      link.click();
      window.URL.revokeObjectURL(url);
      this.notificationService.success('Downloaded', `Saved ${this.generatedPdf?.fileName}`);
    });
  }
}
