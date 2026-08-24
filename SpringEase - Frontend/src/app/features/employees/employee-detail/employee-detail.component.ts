import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { EmployeeService } from '../../../core/services/employee.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Employee } from '../../../core/models/employee.model';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, PageHeaderComponent, LoadingSpinnerComponent, ConfirmDialogComponent],
  template: `
    <app-page-header 
      title="Employee Profile Details" 
      subtitle="Detailed record view for SpringEase Employee Starter" 
      breadcrumb="Employee Details">
      <button class="btn btn-outline-secondary rounded-pill px-3 shadow-xs" (click)="goBack()">
        <i class="bi bi-arrow-left me-1"></i> Back to List
      </button>
    </app-page-header>

    <div class="row justify-content-center">
      <div class="col-12 col-lg-8">
        <app-loading-spinner *ngIf="loading" message="Loading profile details..."></app-loading-spinner>

        <div *ngIf="!loading && employee" class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
          <!-- Profile Header Card -->
          <div class="bg-dark bg-gradient text-white p-4 p-md-5 position-relative">
            <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
              <div class="d-flex align-items-center">
                <div class="rounded-circle bg-primary text-white fw-bold display-6 d-flex align-items-center justify-content-center me-3 shadow-md" style="width: 70px; height: 70px;">
                  {{ employee.name.charAt(0) }}
                </div>
                <div>
                  <h3 class="fw-bold mb-1">{{ employee.name }}</h3>
                  <div class="d-flex align-items-center gap-2">
                    <span class="badge bg-primary-subtle text-primary border border-primary-subtle font-monospace">{{ employee.employeeId }}</span>
                    <span class="badge bg-success-subtle text-success border border-success-subtle">{{ employee.department }} Department</span>
                  </div>
                </div>
              </div>
              <div class="d-flex gap-2">
                <button class="btn btn-light rounded-pill px-3 fw-semibold text-dark" (click)="editEmployee()">
                  <i class="bi bi-pencil me-1"></i> Edit Profile
                </button>
                <button class="btn btn-outline-danger rounded-pill px-3 text-white" (click)="showDeleteModal = true">
                  <i class="bi bi-trash3 me-1"></i> Delete
                </button>
              </div>
            </div>
          </div>

          <!-- Metadata Body -->
          <div class="card-body p-4 p-md-5">
            <h5 class="fw-bold text-dark mb-4 pb-2 border-bottom">Profile Metadata & Contact Information</h5>

            <div class="row g-4">
              <div class="col-12 col-sm-6">
                <div class="p-3 bg-light rounded-3">
                  <small class="text-muted text-uppercase fw-bold fs-8 d-block mb-1">Email Address</small>
                  <div class="fw-semibold text-dark fs-6"><i class="bi bi-envelope text-primary me-2"></i>{{ employee.email }}</div>
                </div>
              </div>

              <div class="col-12 col-sm-6">
                <div class="p-3 bg-light rounded-3">
                  <small class="text-muted text-uppercase fw-bold fs-8 d-block mb-1">Phone Number</small>
                  <div class="fw-semibold text-dark fs-6 font-monospace"><i class="bi bi-telephone text-primary me-2"></i>{{ employee.phone }}</div>
                </div>
              </div>

              <div class="col-12 col-sm-6">
                <div class="p-3 bg-light rounded-3">
                  <small class="text-muted text-uppercase fw-bold fs-8 d-block mb-1">Department</small>
                  <div class="fw-semibold text-dark fs-6"><i class="bi bi-building text-primary me-2"></i>{{ employee.department }}</div>
                </div>
              </div>

              <div class="col-12 col-sm-6">
                <div class="p-3 bg-light rounded-3">
                  <small class="text-muted text-uppercase fw-bold fs-8 d-block mb-1">Monthly Salary</small>
                  <div class="fw-bold text-success fs-5"><i class="bi bi-currency-rupee me-1"></i>₹{{ employee.salary | number }}</div>
                </div>
              </div>

              <div class="col-12 col-sm-6">
                <div class="p-3 bg-light rounded-3">
                  <small class="text-muted text-uppercase fw-bold fs-8 d-block mb-1">System Created Date</small>
                  <div class="fw-semibold text-dark fs-6"><i class="bi bi-calendar-event text-primary me-2"></i>{{ employee.createdAt || '2026-01-15' }}</div>
                </div>
              </div>

              <div class="col-12 col-sm-6">
                <div class="p-3 bg-light rounded-3">
                  <small class="text-muted text-uppercase fw-bold fs-8 d-block mb-1">Record Status</small>
                  <div class="fw-semibold text-success fs-6"><i class="bi bi-check-circle-fill me-2"></i>Active Record</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Confirm Delete Modal -->
    <app-confirm-dialog
      [isOpen]="showDeleteModal"
      title="Delete Employee"
      [message]="'Are you sure you want to delete ' + (employee?.name || 'this record') + '? This action cannot be undone.'"
      confirmText="Delete Employee"
      cancelText="Cancel"
      [loading]="deleteLoading"
      (confirmed)="onDeleteConfirmed()"
      (cancelled)="showDeleteModal = false">
    </app-confirm-dialog>
  `,
  styles: [`
    .fs-7 { font-size: 0.85rem; }
    .fs-8 { font-size: 0.72rem; }
  `]
})
export class EmployeeDetailComponent implements OnInit {
  private employeeService = inject(EmployeeService);
  private notificationService = inject(NotificationService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  employee: Employee | null = null;
  loading = false;
  showDeleteModal = false;
  deleteLoading = false;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadEmployee(+id);
    }
  }

  loadEmployee(id: number): void {
    this.loading = true;
    this.employeeService.getEmployeeById(id).subscribe({
      next: (res) => {
        this.employee = res.data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.notificationService.error('Error', err.message || 'Could not fetch employee details');
        this.router.navigate(['/employees']);
      }
    });
  }

  editEmployee(): void {
    if (this.employee?.id) {
      this.router.navigate(['/employees', this.employee.id, 'edit']);
    }
  }

  onDeleteConfirmed(): void {
    if (!this.employee?.id) return;
    this.deleteLoading = true;
    this.employeeService.deleteEmployee(this.employee.id).subscribe({
      next: () => {
        this.deleteLoading = false;
        this.showDeleteModal = false;
        this.notificationService.success('Deleted!', 'Employee profile removed.');
        this.router.navigate(['/employees']);
      },
      error: () => {
        this.deleteLoading = false;
        this.notificationService.error('Error', 'Could not delete employee profile.');
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/employees']);
  }
}
