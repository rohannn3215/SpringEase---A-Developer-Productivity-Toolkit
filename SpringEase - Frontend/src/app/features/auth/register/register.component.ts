import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

// Password Match Validator
export const passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');
  if (!password || !confirmPassword) return null;
  return password.value === confirmPassword.value ? null : { passwordMismatch: true };
};

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center bg-dark bg-gradient py-5 px-3 position-relative overflow-hidden">
      <!-- Decorative Glows -->
      <div class="glow-bg top-0 end-0 bg-success opacity-25 rounded-circle blur-3xl"></div>
      <div class="glow-bg bottom-0 start-0 bg-primary opacity-25 rounded-circle blur-3xl"></div>

      <div class="card border-0 shadow-2xl rounded-4 overflow-hidden w-100 max-w-500 z-1" style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(20px);">
        <div class="card-header bg-white border-0 text-center pt-5 pb-3 px-4">
          <div class="d-inline-flex align-items-center justify-content-center bg-success text-white rounded-4 p-3 shadow-md mb-3">
            <i class="bi bi-person-plus-fill display-6"></i>
          </div>
          <h3 class="fw-extrabold text-dark tracking-tight mb-1">Create Account</h3>
          <p class="text-muted fs-6 mb-0">Join SpringEase Developer Toolkit</p>
        </div>

        <div class="card-body p-4 p-md-5 pt-0">
          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
            <!-- Full Name -->
            <div class="mb-3">
              <label for="name" class="form-label fw-semibold text-dark fs-7">Full Name</label>
              <div class="input-group">
                <span class="input-group-text bg-light border-end-0 rounded-start-3 text-muted">
                  <i class="bi bi-person"></i>
                </span>
                <input 
                  type="text" 
                  id="name" 
                  formControlName="name" 
                  class="form-control bg-light border-start-0 rounded-end-3" 
                  placeholder="Rahul Sharma"
                  [ngClass]="{ 'is-invalid': f['name'].touched && f['name'].errors }">
              </div>
              <div *ngIf="f['name'].touched && f['name'].errors" class="invalid-feedback d-block fs-8 mt-1">
                <span *ngIf="f['name'].errors['required']">Full Name is required.</span>
                <span *ngIf="f['name'].errors['minlength']">Name must be at least 3 characters.</span>
              </div>
            </div>

            <!-- Email -->
            <div class="mb-3">
              <label for="email" class="form-label fw-semibold text-dark fs-7">Email Address</label>
              <div class="input-group">
                <span class="input-group-text bg-light border-end-0 rounded-start-3 text-muted">
                  <i class="bi bi-envelope"></i>
                </span>
                <input 
                  type="email" 
                  id="email" 
                  formControlName="email" 
                  class="form-control bg-light border-start-0 rounded-end-3" 
                  placeholder="developer@example.com"
                  [ngClass]="{ 'is-invalid': f['email'].touched && f['email'].errors }">
              </div>
              <div *ngIf="f['email'].touched && f['email'].errors" class="invalid-feedback d-block fs-8 mt-1">
                <span *ngIf="f['email'].errors['required']">Email address is required.</span>
                <span *ngIf="f['email'].errors['email']">Please enter a valid email address.</span>
              </div>
            </div>

            <!-- Phone Number -->
            <div class="mb-3">
              <label for="phone" class="form-label fw-semibold text-dark fs-7">Phone Number</label>
              <div class="input-group">
                <span class="input-group-text bg-light border-end-0 rounded-start-3 text-muted">
                  <i class="bi bi-telephone"></i>
                </span>
                <input 
                  type="text" 
                  id="phone" 
                  formControlName="phone" 
                  class="form-control bg-light border-start-0 rounded-end-3" 
                  placeholder="9876543210"
                  [ngClass]="{ 'is-invalid': f['phone'].touched && f['phone'].errors }">
              </div>
              <div *ngIf="f['phone'].touched && f['phone'].errors" class="invalid-feedback d-block fs-8 mt-1">
                <span *ngIf="f['phone'].errors['required']">Phone number is required.</span>
                <span *ngIf="f['phone'].errors['pattern']">Must be a valid 10-digit phone number.</span>
              </div>
            </div>

            <!-- Password -->
            <div class="mb-3">
              <label for="password" class="form-label fw-semibold text-dark fs-7">Password</label>
              <div class="input-group">
                <span class="input-group-text bg-light border-end-0 rounded-start-3 text-muted">
                  <i class="bi bi-lock"></i>
                </span>
                <input 
                  [type]="showPassword ? 'text' : 'password'" 
                  id="password" 
                  formControlName="password" 
                  class="form-control bg-light border-start-0 border-end-0" 
                  placeholder="Admin@123"
                  [ngClass]="{ 'is-invalid': f['password'].touched && f['password'].errors }">
                <button 
                  type="button" 
                  class="btn btn-light border border-start-0 rounded-end-3 text-muted" 
                  (click)="showPassword = !showPassword">
                  <i [class]="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                </button>
              </div>
              <div *ngIf="f['password'].touched && f['password'].errors" class="invalid-feedback d-block fs-8 mt-1">
                <span *ngIf="f['password'].errors['required']">Password is required.</span>
                <span *ngIf="f['password'].errors['pattern']">Must be at least 8 chars with Uppercase, Number & Special character.</span>
              </div>
            </div>

            <!-- Confirm Password -->
            <div class="mb-4">
              <label for="confirmPassword" class="form-label fw-semibold text-dark fs-7">Confirm Password</label>
              <div class="input-group">
                <span class="input-group-text bg-light border-end-0 rounded-start-3 text-muted">
                  <i class="bi bi-check2-circle"></i>
                </span>
                <input 
                  type="password" 
                  id="confirmPassword" 
                  formControlName="confirmPassword" 
                  class="form-control bg-light border-start-0 rounded-end-3" 
                  placeholder="••••••••"
                  [ngClass]="{ 'is-invalid': (f['confirmPassword'].touched || registerForm.touched) && (f['confirmPassword'].errors || registerForm.errors?.['passwordMismatch']) }">
              </div>
              <div *ngIf="(f['confirmPassword'].touched || registerForm.touched) && registerForm.errors?.['passwordMismatch']" class="invalid-feedback d-block fs-8 mt-1">
                Passwords do not match.
              </div>
            </div>

            <!-- Submit Button -->
            <button 
              type="submit" 
              class="btn btn-success w-100 py-3 rounded-3 fw-bold shadow-md d-flex align-items-center justify-content-center"
              [disabled]="loading || registerForm.invalid">
              <span *ngIf="loading" class="spinner-border spinner-border-sm me-2" role="status"></span>
              <span>{{ loading ? 'Registering...' : 'Complete Registration' }}</span>
            </button>
          </form>

          <div class="text-center mt-4 pt-2 border-top">
            <span class="text-muted fs-7">Already registered? </span>
            <a routerLink="/login" class="fw-bold text-success text-decoration-none fs-7 ms-1">Login here</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .max-w-500 { max-width: 500px; }
    .glow-bg {
      position: absolute;
      width: 400px;
      height: 400px;
      filter: blur(80px);
    }
    .fs-7 { font-size: 0.85rem; }
    .fs-8 { font-size: 0.75rem; }
    .fw-extrabold { font-weight: 800; }
  `]
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private notificationService = inject(NotificationService);

  registerForm: FormGroup;
  loading = false;
  showPassword = false;

  constructor() {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      password: ['', [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: passwordMatchValidator });
  }

  get f() { return this.registerForm.controls; }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.authService.register(this.registerForm.value).subscribe({
      next: (res) => {
        this.loading = false;
        this.notificationService.success('Registration Complete', res.message);
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.loading = false;
        this.notificationService.error('Registration Failed', err.message || 'Error occurred during registration.');
      }
    });
  }
}
