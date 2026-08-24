import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { EmployeeService } from '../../../core/services/employee.service';
import { NotificationService } from '../../../core/services/notification.service';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, PageHeaderComponent, LoadingSpinnerComponent],
  template: `
    <app-page-header 
      [title]="isEditMode ? 'Edit Employee Record' : 'Add New Employee'" 
      [subtitle]="isEditMode ? 'Update existing employee profile and details' : 'Create a new employee record in SpringEase toolkit'" 
      [breadcrumb]="isEditMode ? 'Edit Employee' : 'Add Employee'">
      <button class="btn btn-outline-secondary rounded-pill px-3 shadow-xs" (click)="cancel()">
        <i class="bi bi-arrow-left me-1"></i> Back to List
      </button>
    </app-page-header>

    <div class="row justify-content-center">
      <div class="col-12 col-lg-8">
        <div class="card border-0 shadow-sm rounded-4 bg-white p-4 p-md-5">
          <app-loading-spinner *ngIf="loadingData" message="Loading employee record..."></app-loading-spinner>

          <form *ngIf="!loadingData" [formGroup]="empForm" (ngSubmit)="onSubmit()">
            <!-- Form Header Subtitle -->
            <div class="d-flex align-items-center mb-4 pb-3 border-bottom">
              <div class="rounded-circle bg-primary-subtle text-primary p-3 me-3">
                <i [class]="isEditMode ? 'bi bi-pencil-square fs-4' : 'bi bi-person-plus-fill fs-4'"></i>
              </div>
              <div>
                <h5 class="fw-bold text-dark mb-0">{{ isEditMode ? 'Modify Employee Profile' : 'Employee Details Form' }}</h5>
                <small class="text-muted">SpringEase Validation Starter constraints active</small>
              </div>
            </div>

            <div class="row g-3">
              <!-- Employee ID -->
              <div class="col-12 col-md-6">
                <label for="employeeId" class="form-label fw-semibold text-dark fs-7">Employee ID</label>
                <input 
                  type="text" 
                  id="employeeId" 
                  formControlName="employeeId" 
                  class="form-control bg-light" 
                  placeholder="EMP-1009"
                  [ngClass]="{ 'is-invalid': f['employeeId'].touched && f['employeeId'].errors }">
                <div *ngIf="f['employeeId'].touched && f['employeeId'].errors" class="invalid-feedback d-block fs-8 mt-1">
                  <span *ngIf="f['employeeId'].errors['required']">Employee ID is required.</span>
                  <span *ngIf="f['employeeId'].errors['maxlength']">Maximum 10 characters allowed.</span>
                </div>
              </div>

              <!-- Name -->
              <div class="col-12 col-md-6">
                <label for="name" class="form-label fw-semibold text-dark fs-7">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  formControlName="name" 
                  class="form-control bg-light" 
                  placeholder="Manish Verma"
                  [ngClass]="{ 'is-invalid': f['name'].touched && f['name'].errors }">
                <div *ngIf="f['name'].touched && f['name'].errors" class="invalid-feedback d-block fs-8 mt-1">
                  <span *ngIf="f['name'].errors['required']">Full Name is required.</span>
                  <span *ngIf="f['name'].errors['minlength']">Name must be at least 3 characters.</span>
                  <span *ngIf="f['name'].errors['maxlength']">Maximum 50 characters allowed.</span>
                </div>
              </div>

              <!-- Email -->
              <div class="col-12 col-md-6">
                <label for="email" class="form-label fw-semibold text-dark fs-7">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  formControlName="email" 
                  class="form-control bg-light" 
                  placeholder="manish.v@springease.io"
                  [ngClass]="{ 'is-invalid': f['email'].touched && f['email'].errors }">
                <div *ngIf="f['email'].touched && f['email'].errors" class="invalid-feedback d-block fs-8 mt-1">
                  <span *ngIf="f['email'].errors['required']">Email address is required.</span>
                  <span *ngIf="f['email'].errors['email']">Please enter a valid email address format.</span>
                </div>
              </div>

              <!-- Phone -->
              <div class="col-12 col-md-6">
                <label for="phone" class="form-label fw-semibold text-dark fs-7">Phone Number</label>
                <input 
                  type="text" 
                  id="phone" 
                  formControlName="phone" 
                  class="form-control bg-light font-monospace" 
                  placeholder="9876543210"
                  [ngClass]="{ 'is-invalid': f['phone'].touched && f['phone'].errors }">
                <div *ngIf="f['phone'].touched && f['phone'].errors" class="invalid-feedback d-block fs-8 mt-1">
                  <span *ngIf="f['phone'].errors['required']">Phone number is required.</span>
                  <span *ngIf="f['phone'].errors['pattern']">Must be a valid 10-digit number.</span>
                </div>
              </div>

              <!-- Department -->
              <div class="col-12 col-md-6">
                <label for="department" class="form-label fw-semibold text-dark fs-7">Department</label>
                <select 
                  id="department" 
                  formControlName="department" 
                  class="form-select bg-light"
                  [ngClass]="{ 'is-invalid': f['department'].touched && f['department'].errors }">
                  <option value="">-- Select Department --</option>
                  <option value="IT">IT (Software & Systems)</option>
                  <option value="HR">HR (Human Resources)</option>
                  <option value="Finance">Finance & Accounting</option>
                  <option value="Marketing">Marketing & Design</option>
                  <option value="Sales">Sales & Business Dev</option>
                </select>
                <div *ngIf="f['department'].touched && f['department'].errors" class="invalid-feedback d-block fs-8 mt-1">
                  Please select a department.
                </div>
              </div>

              <!-- Salary -->
              <div class="col-12 col-md-6">
                <label for="salary" class="form-label fw-semibold text-dark fs-7">Monthly Salary (₹)</label>
                <div class="input-group">
                  <span class="input-group-text bg-light">₹</span>
                  <input 
                    type="number" 
                    id="salary" 
                    formControlName="salary" 
                    class="form-control bg-light" 
                    placeholder="75000"
                    [ngClass]="{ 'is-invalid': f['salary'].touched && f['salary'].errors }">
                </div>
                <div *ngIf="f['salary'].touched && f['salary'].errors" class="invalid-feedback d-block fs-8 mt-1">
                  <span *ngIf="f['salary'].errors['required']">Salary is required.</span>
                  <span *ngIf="f['salary'].errors['min']">Salary must be greater than 0.</span>
                </div>
              </div>
            </div>

            <!-- Buttons Action Row -->
            <div class="d-flex align-items-center justify-content-end gap-3 mt-4 pt-3 border-top">
              <button type="button" class="btn btn-light rounded-pill px-4 fw-semibold" (click)="cancel()">
                Cancel
              </button>
              <button 
                type="submit" 
                class="btn btn-primary rounded-pill px-5 fw-bold shadow-sm d-flex align-items-center"
                [disabled]="saving || empForm.invalid">
                <span *ngIf="saving" class="spinner-border spinner-border-sm me-2" role="status"></span>
                <span>{{ saving ? 'Saving...' : (isEditMode ? 'Update Employee' : 'Save Employee') }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .fs-7 { font-size: 0.85rem; }
    .fs-8 { font-size: 0.75rem; }
  `]
})
export class EmployeeFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private employeeService = inject(EmployeeService);
  private notificationService = inject(NotificationService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  empForm: FormGroup;
  isEditMode = false;
  employeeId?: number;
  loadingData = false;
  saving = false;

  constructor() {
    this.empForm = this.fb.group({
      employeeId: ['', [Validators.required, Validators.maxLength(10)]],
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      department: ['', [Validators.required]],
      salary: [null, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.employeeId = +idParam;
      this.loadEmployee(this.employeeId);
    } else {
      // Auto-generate employee ID suggest for Add mode
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      this.empForm.patchValue({ employeeId: `EMP-${randomNum}` });
    }
  }

  get f() { return this.empForm.controls; }

  loadEmployee(id: number): void {
    this.loadingData = true;
    this.employeeService.getEmployeeById(id).subscribe({
      next: (res) => {
        this.loadingData = false;
        this.empForm.patchValue(res.data);
      },
      error: (err) => {
        this.loadingData = false;
        this.notificationService.error('Error', err.message || 'Employee record not found');
        this.router.navigate(['/employees']);
      }
    });
  }

  onSubmit(): void {
    if (this.empForm.invalid) {
      this.empForm.markAllAsTouched();
      return;
    }

    this.saving = true;

    if (this.isEditMode && this.employeeId) {
      this.employeeService.updateEmployee(this.employeeId, this.empForm.value).subscribe({
        next: (res) => {
          this.saving = false;
          this.notificationService.success('Success', res.message);
          this.router.navigate(['/employees']);
        },
        error: (err) => {
          this.saving = false;
          this.notificationService.error('Error', err.message || 'Failed to update employee');
        }
      });
    } else {
      this.employeeService.createEmployee(this.empForm.value).subscribe({
        next: (res) => {
          this.saving = false;
          this.notificationService.success('Success', res.message);
          this.router.navigate(['/employees']);
        },
        error: (err) => {
          this.saving = false;
          this.notificationService.error('Error', err.message || 'Failed to create employee');
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/employees']);
  }
}
