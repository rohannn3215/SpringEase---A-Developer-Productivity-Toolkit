import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExcelImportService } from '../../core/services/excel-import.service';
import { NotificationService } from '../../core/services/notification.service';
import { ExcelImportResult } from '../../core/models/excel.model';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-excel-import',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent],
  template: `
    <app-page-header 
      title="Excel Import Starter" 
      subtitle="Bulk Data Parsing, Row-Level Validation & Batch DB Ingestion" 
      breadcrumb="Excel Import">
    </app-page-header>

    <!-- Upload & File Selection Section -->
    <div class="card border-0 shadow-sm rounded-4 bg-white p-4 p-md-5 mb-4">
      <div class="d-flex align-items-center mb-4 pb-3 border-bottom">
        <div class="rounded-circle bg-success-subtle text-success p-3 me-3">
          <i class="bi bi-file-earmark-excel-fill fs-4"></i>
        </div>
        <div>
          <h5 class="fw-bold text-dark mb-0">Upload Excel Spreadsheet</h5>
          <small class="text-muted">Supports Microsoft Excel (.xlsx) files up to 10MB</small>
        </div>
      </div>

      <!-- Drag & Drop Zone -->
      <div 
        class="drag-drop-zone rounded-4 p-5 text-center transition-all cursor-pointer mb-4"
        [class.drag-over]="isDragging"
        (dragover)="onDragOver($event)"
        (dragleave)="onDragLeave($event)"
        (drop)="onDrop($event)"
        (click)="fileInput.click()">
        
        <input 
          #fileInput 
          type="file" 
          accept=".xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" 
          class="d-none" 
          (change)="onFileSelected($event)">

        <div class="rounded-circle bg-success-subtle text-success p-3 d-inline-flex mb-3 shadow-xs">
          <i class="bi bi-cloud-arrow-up display-5"></i>
        </div>
        <h5 class="fw-bold text-dark mb-1">Drag and drop your .xlsx file here</h5>
        <p class="text-muted fs-7 mb-3">or click to browse your local computer</p>
        <span class="badge bg-light text-secondary border px-3 py-2 fs-8 font-monospace">Accepted format: .xlsx</span>
      </div>

      <!-- File Details & Action Toolbar -->
      <div *ngIf="selectedFile" class="p-3 bg-light rounded-3 border d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
        <div class="d-flex align-items-center">
          <i class="bi bi-file-earmark-excel-fill text-success fs-3 me-3"></i>
          <div>
            <div class="fw-bold text-dark fs-7">{{ selectedFile.name }}</div>
            <small class="text-muted fs-8 font-monospace">{{ (selectedFile.size / 1024).toFixed(1) }} KB</small>
          </div>
        </div>

        <div class="d-flex gap-2">
          <button type="button" class="btn btn-outline-danger rounded-pill px-3 fs-7" (click)="removeFile()">
            <i class="bi bi-trash me-1"></i> Remove
          </button>
          <button 
            type="button" 
            class="btn btn-success rounded-pill px-4 fw-bold shadow-xs fs-7" 
            [disabled]="loading"
            (click)="onValidateAndImport()">
            <span *ngIf="loading" class="spinner-border spinner-border-sm me-2" role="status"></span>
            <i *ngIf="!loading" class="bi bi-check-circle me-1"></i>
            Validate & Import
          </button>
        </div>
      </div>
    </div>

    <!-- Import Summary Metrics Bar -->
    <div *ngIf="importResult" class="row g-3 mb-4">
      <div class="col-6 col-md-2.4 col-lg">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white text-center">
          <small class="text-muted fw-bold fs-8 uppercase d-block mb-1">Total Rows</small>
          <h4 class="fw-bold text-dark mb-0">{{ importResult.totalRows }}</h4>
        </div>
      </div>

      <div class="col-6 col-md-2.4 col-lg">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white text-center">
          <small class="text-success fw-bold fs-8 uppercase d-block mb-1">Valid Rows</small>
          <h4 class="fw-bold text-success mb-0">{{ importResult.validRows }}</h4>
        </div>
      </div>

      <div class="col-6 col-md-2.4 col-lg">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white text-center">
          <small class="text-danger fw-bold fs-8 uppercase d-block mb-1">Invalid Rows</small>
          <h4 class="fw-bold text-danger mb-0">{{ importResult.invalidRows }}</h4>
        </div>
      </div>

      <div class="col-6 col-md-2.4 col-lg">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white text-center">
          <small class="text-primary fw-bold fs-8 uppercase d-block mb-1">Imported Rows</small>
          <h4 class="fw-bold text-primary mb-0">{{ importResult.importedRows }}</h4>
        </div>
      </div>

      <div class="col-6 col-md-2.4 col-lg">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white text-center">
          <small class="text-warning fw-bold fs-8 uppercase d-block mb-1">Failed Rows</small>
          <h4 class="fw-bold text-warning mb-0">{{ importResult.failedRows }}</h4>
        </div>
      </div>
    </div>

    <!-- Parsed Data Preview Table & Validation Log -->
    <div *ngIf="importResult" class="card border-0 shadow-sm rounded-4 bg-white p-4">
      <div class="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
        <div>
          <h5 class="fw-bold text-dark mb-0">Import Preview & Validation Breakdown</h5>
          <small class="text-muted">Parsed {{ importResult.totalRows }} records from {{ importResult.fileName }}</small>
        </div>
        <span class="badge bg-success-subtle text-success border border-success-subtle">
          Batch Ready
        </span>
      </div>

      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0 fs-7">
          <thead class="table-light">
            <tr>
              <th scope="col" class="ps-3">Row #</th>
              <th scope="col">EMP ID</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Phone</th>
              <th scope="col">Department</th>
              <th scope="col" class="text-end">Salary</th>
              <th scope="col" class="text-center">Status & Errors</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let row of importResult.rows" [class.table-danger-subtle]="!row.isValid">
              <td class="ps-3 fw-mono text-muted fs-8">Row {{ row.rowNumber }}</td>
              <td class="fw-bold font-monospace text-primary">{{ row.employeeId }}</td>
              <td class="fw-semibold text-dark">{{ row.name }}</td>
              <td class="text-muted">{{ row.email }}</td>
              <td class="font-monospace text-muted">{{ row.phone || 'N/A' }}</td>
              <td><span class="badge bg-secondary-subtle text-secondary">{{ row.department }}</span></td>
              <td class="text-end fw-bold">₹{{ row.salary | number }}</td>
              <td class="text-center">
                <span *ngIf="row.isValid" class="badge bg-success-subtle text-success border border-success-subtle px-3 py-1">
                  <i class="bi bi-check-circle me-1"></i> Valid
                </span>
                <div *ngIf="!row.isValid" class="d-flex flex-column align-items-center">
                  <span class="badge bg-danger-subtle text-danger border border-danger-subtle px-3 py-1 mb-1">
                    <i class="bi bi-x-circle me-1"></i> Invalid
                  </span>
                  <small *ngFor="let err of row.errors" class="text-danger fw-bold fs-8">
                    {{ err }}
                  </small>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .drag-drop-zone {
      border: 2px dashed #cbd5e1;
      background-color: #f8fafc;
    }
    .drag-drop-zone:hover, .drag-drop-zone.drag-over {
      border-color: #198754;
      background-color: #f0fdf4;
    }
    .fs-7 { font-size: 0.85rem; }
    .fs-8 { font-size: 0.72rem; }
    .table-danger-subtle { background-color: #fff5f5; }
  `]
})
export class ExcelImportComponent {
  private excelImportService = inject(ExcelImportService);
  private notificationService = inject(NotificationService);

  selectedFile: File | null = null;
  isDragging = false;
  loading = false;
  importResult: ExcelImportResult | null = null;

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
    if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
      this.handleFile(event.dataTransfer.files[0]);
    }
  }

  onFileSelected(event: any): void {
    if (event.target.files && event.target.files.length > 0) {
      this.handleFile(event.target.files[0]);
    }
  }

  handleFile(file: File): void {
    if (!file.name.endsWith('.xlsx')) {
      this.notificationService.error('Invalid Format', 'Please upload a valid Microsoft Excel (.xlsx) file.');
      return;
    }
    this.selectedFile = file;
    this.importResult = null;
  }

  removeFile(): void {
    this.selectedFile = null;
    this.importResult = null;
  }

  onValidateAndImport(): void {
    if (!this.selectedFile) return;

    this.loading = true;
    this.excelImportService.importExcel(this.selectedFile).subscribe({
      next: (res) => {
        this.loading = false;
        this.importResult = res.data;
        this.notificationService.success('Import Finished', res.message);
      },
      error: () => {
        this.loading = false;
        this.notificationService.error('Error', 'Failed to process Excel file');
      }
    });
  }
}
