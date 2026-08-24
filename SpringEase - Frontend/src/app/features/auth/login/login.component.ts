import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center bg-dark bg-gradient py-5 px-3 position-relative overflow-hidden">
      <!-- Decorative Background Glows -->
      <div class="glow-bg top-0 start-0 bg-primary opacity-25 rounded-circle blur-3xl"></div>
      <div class="glow-bg bottom-0 end-0 bg-info opacity-25 rounded-circle blur-3xl"></div>

      <div class="card border-0 shadow-2xl rounded-4 overflow-hidden w-100 max-w-450 z-1" style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(20px);">
        <div class="card-header bg-white border-0 text-center pt-5 pb-4 px-4">
          <div class="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-4 p-3 shadow-md mb-3">
            <i class="bi bi-lightning-charge-fill display-6"></i>
          </div>
          <h3 class="fw-extrabold text-dark tracking-tight mb-1">Spring<span class="text-primary">Ease</span></h3>
          <p class="text-muted fs-6 mb-0">Developer Productivity Toolkit for Spring Boot</p>
        </div>

        <div class="card-body p-4 p-md-5 pt-0">
          <div *ngIf="errorMessage" class="alert alert-danger border-0 shadow-xs rounded-3 d-flex align-items-center mb-4">
            <i class="bi bi-exclamation-octagon-fill me-2 fs-5"></i>
            <div>{{ errorMessage }}</div>
          </div>

          <!-- Quick Fill Demo Banner -->
          <div class="alert alert-info border-0 shadow-xs rounded-3 mb-4 p-3 fs-7">
            <div class="fw-bold mb-1"><i class="bi bi-key-fill me-1"></i> Demo Credentials:</div>
            <div class="font-monospace">Email: <span class="fw-bold">admin&#64;springease.com</span></div>
            <div class="font-monospace">Pass: <span class="fw-bold">Admin&#64;123</span></div>
            <button type="button" class="btn btn-sm btn-info text-white mt-2 w-100 rounded-pill font-monospace" (click)="fillDemoCredentials()">
              Auto-Fill Credentials
            </button>
          </div>

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <!-- Email Input -->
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
                  placeholder="admin@springease.com"
                  [ngClass]="{ 'is-invalid': f['email'].touched && f['email'].errors }">
              </div>
              <div *ngIf="f['email'].touched && f['email'].errors" class="invalid-feedback d-block fs-8 mt-1">
                <span *ngIf="f['email'].errors['required']">Email is required.</span>
                <span *ngIf="f['email'].errors['email']">Please enter a valid email address.</span>
              </div>
            </div>

            <!-- Password Input -->
            <div class="mb-3">
              <div class="d-flex justify-content-between align-items-center mb-1">
                <label for="password" class="form-label fw-semibold text-dark fs-7 mb-0">Password</label>
              </div>
              <div class="input-group">
                <span class="input-group-text bg-light border-end-0 rounded-start-3 text-muted">
                  <i class="bi bi-lock"></i>
                </span>
                <input 
                  [type]="showPassword ? 'text' : 'password'" 
                  id="password" 
                  formControlName="password" 
                  class="form-control bg-light border-start-0 border-end-0" 
                  placeholder="••••••••"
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
              </div>
            </div>

            <!-- Remember Me -->
            <div class="d-flex align-items-center justify-content-between mb-4">
              <div class="form-check">
                <input type="checkbox" class="form-check-input" id="rememberMe" formControlName="rememberMe">
                <label class="form-check-label fs-7 text-muted" for="rememberMe">Remember me</label>
              </div>
            </div>

            <!-- Submit Button -->
            <button 
              type="submit" 
              class="btn btn-primary w-100 py-3 rounded-3 fw-bold shadow-md d-flex align-items-center justify-content-center"
              [disabled]="loading || loginForm.invalid">
              <span *ngIf="loading" class="spinner-border spinner-border-sm me-2" role="status"></span>
              <span>{{ loading ? 'Signing In...' : 'Sign In to SpringEase' }}</span>
            </button>
          </form>

          <div class="text-center mt-4 pt-2 border-top">
            <span class="text-muted fs-7">Don't have an account? </span>
            <a routerLink="/register" class="fw-bold text-primary text-decoration-none fs-7 ms-1">Register here</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .max-w-450 { max-width: 450px; }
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
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private notificationService = inject(NotificationService);

  loginForm: FormGroup;
  loading = false;
  showPassword = false;
  errorMessage = '';

  constructor() {
    this.loginForm = this.fb.group({
      email: ['admin@springease.com', [Validators.required, Validators.email]],
      password: ['Admin@123', [Validators.required]],
      rememberMe: [true]
    });
  }

  get f() { return this.loginForm.controls; }

  fillDemoCredentials(): void {
    this.loginForm.patchValue({
      email: 'admin@springease.com',
      password: 'Admin@123'
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.loading = false;
        this.notificationService.success('Welcome Back!', res.message);
        const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
        this.router.navigateByUrl(returnUrl);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.message || 'Login failed. Please check credentials.';
        this.notificationService.error('Authentication Error', this.errorMessage);
      }
    });
  }
}
