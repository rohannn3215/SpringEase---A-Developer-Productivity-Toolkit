import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { JsonViewerComponent } from '../../shared/components/json-viewer/json-viewer.component';

@Component({
  selector: 'app-validation',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageHeaderComponent, JsonViewerComponent],
  template: `
    <app-page-header 
      title="Validation Starter" 
      subtitle="Declarative DTO constraints and client-server validation mapping" 
      breadcrumb="Validation Demo">
    </app-page-header>

    <div class="row g-4">
      <!-- Interactive Form Side -->
      <div class="col-12 col-lg-7">
        <div class="card border-0 shadow-sm rounded-4 bg-white p-4 p-md-5">
          <div class="d-flex align-items-center mb-4 pb-3 border-bottom">
            <div class="rounded-circle bg-warning-subtle text-warning-emphasis p-3 me-3">
              <i class="bi bi-shield-check fs-4"></i>
            </div>
            <div>
              <h5 class="fw-bold text-dark mb-0">Validation Rules Demo Form</h5>
              <small class="text-muted">Test client-side constraints in real time</small>
            </div>
          </div>

          <form [formGroup]="demoForm" (ngSubmit)="onTestValidation()">
            <!-- Name -->
            <div class="mb-3">
              <label for="name" class="form-label fw-semibold text-dark fs-7">Name (Required, Min 3 chars)</label>
              <input 
                type="text" 
                id="name" 
                formControlName="name" 
                class="form-control bg-light" 
                placeholder="Enter full name"
                [ngClass]="{ 'is-invalid': f['name'].touched && f['name'].errors }">
              <div *ngIf="f['name'].touched && f['name'].errors" class="invalid-feedback d-block fs-8 mt-1">
                <span *ngIf="f['name'].errors['required']">Field 'name' is required (&#64;NotBlank).</span>
                <span *ngIf="f['name'].errors['minlength']">Field 'name' must be at least 3 characters (&#64;Size).</span>
              </div>
            </div>

            <!-- Email -->
            <div class="mb-3">
              <label for="email" class="form-label fw-semibold text-dark fs-7">Email (Required, Email Pattern)</label>
              <input 
                type="email" 
                id="email" 
                formControlName="email" 
                class="form-control bg-light" 
                placeholder="test@domain.com"
                [ngClass]="{ 'is-invalid': f['email'].touched && f['email'].errors }">
              <div *ngIf="f['email'].touched && f['email'].errors" class="invalid-feedback d-block fs-8 mt-1">
                <span *ngIf="f['email'].errors['required']">Field 'email' is required (&#64;NotBlank).</span>
                <span *ngIf="f['email'].errors['email']">Must be a valid email format (&#64;Email).</span>
              </div>
            </div>

            <!-- Phone -->
            <div class="mb-3">
              <label for="phone" class="form-label fw-semibold text-dark fs-7">Phone Number (10 Digits)</label>
              <input 
                type="text" 
                id="phone" 
                formControlName="phone" 
                class="form-control bg-light font-monospace" 
                placeholder="9876543210"
                [ngClass]="{ 'is-invalid': f['phone'].touched && f['phone'].errors }">
              <div *ngIf="f['phone'].touched && f['phone'].errors" class="invalid-feedback d-block fs-8 mt-1">
                <span *ngIf="f['phone'].errors['required']">Field 'phone' is required.</span>
                <span *ngIf="f['phone'].errors['pattern']">Must match 10-digit pattern (&#64;Pattern).</span>
              </div>
            </div>

            <!-- Password -->
            <div class="mb-4">
              <label for="password" class="form-label fw-semibold text-dark fs-7">Password (Strong Password Constraint)</label>
              <input 
                type="password" 
                id="password" 
                formControlName="password" 
                class="form-control bg-light" 
                placeholder="Admin@123"
                [ngClass]="{ 'is-invalid': f['password'].touched && f['password'].errors }">
              <div *ngIf="f['password'].touched && f['password'].errors" class="invalid-feedback d-block fs-8 mt-1">
                <span *ngIf="f['password'].errors['required']">Field 'password' is required.</span>
                <span *ngIf="f['password'].errors['pattern']">Password must contain Uppercase, Number & Special character.</span>
              </div>
            </div>

            <div class="d-flex gap-2">
              <button type="submit" class="btn btn-warning text-dark rounded-pill px-4 fw-bold shadow-xs">
                Validate Form
              </button>
              <button type="button" class="btn btn-outline-secondary rounded-pill px-3" (click)="triggerSampleError()">
                Simulate 400 Bad Request Payload
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- JSON Error Response Viewer Side -->
      <div class="col-12 col-lg-5">
        <div class="card border-0 shadow-sm rounded-4 bg-white p-4 h-100">
          <div class="mb-3">
            <h5 class="fw-bold text-dark mb-1">Standard Validation Error Response</h5>
            <p class="text-muted fs-7">
              When a Spring Boot request fails validation, SpringEase automatically formats field error maps into this standardized <code>400 Bad Request</code> response:
            </p>
          </div>

          <app-json-viewer 
            [data]="sampleValidationErrorJson" 
            title="400 Bad Request Payload" 
            badge="HTTP 400" 
            badgeClass="bg-danger">
          </app-json-viewer>

          <div class="mt-4 p-3 bg-light rounded-3 border">
            <div class="fw-bold fs-7 text-dark mb-1"><i class="bi bi-info-circle-fill text-warning me-1"></i> How SpringEase Validation Works:</div>
            <ul class="fs-8 text-secondary mb-0 ps-3">
              <li>Spring Boot controllers apply <code>&#64;Valid</code> on incoming DTO parameters.</li>
              <li>SpringEase GlobalExceptionHandler intercepts <code>MethodArgumentNotValidException</code>.</li>
              <li>Field errors are serialized into a clean key-value map inside <code>data</code>.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .fs-7 { font-size: 0.85rem; }
    .fs-8 { font-size: 0.75rem; }
  `]
})
export class ValidationComponent {
  private fb = inject(FormBuilder);

  demoForm: FormGroup;

  sampleValidationErrorJson = {
    success: false,
    message: "Validation failed",
    data: {
      email: "Invalid email address",
      password: "Password does not meet strength requirements"
    },
    status: 400
  };

  constructor() {
    this.demoForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['invalid-email', [Validators.required, Validators.email]],
      phone: ['123', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      password: ['123', [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]]
    });
    this.demoForm.markAllAsTouched();
  }

  get f() { return this.demoForm.controls; }

  onTestValidation(): void {
    this.demoForm.markAllAsTouched();
    if (this.demoForm.invalid) {
      const fieldErrors: any = {};
      if (this.f['name'].errors) fieldErrors.name = "Name must be at least 3 characters";
      if (this.f['email'].errors) fieldErrors.email = "Invalid email address";
      if (this.f['phone'].errors) fieldErrors.phone = "Phone must be a valid 10-digit number";
      if (this.f['password'].errors) fieldErrors.password = "Password does not meet strength requirements";

      this.sampleValidationErrorJson = {
        success: false,
        message: "Validation failed for 1 or more fields",
        data: fieldErrors,
        status: 400
      };
    } else {
      this.sampleValidationErrorJson = {
        success: true,
        message: "Validation passed successfully!",
        data: this.demoForm.value,
        status: 200
      } as any;
    }
  }

  triggerSampleError(): void {
    this.sampleValidationErrorJson = {
      success: false,
      message: "Validation failed",
      data: {
        email: "Invalid email address",
        password: "Password does not meet strength requirements"
      },
      status: 400
    };
  }
}
