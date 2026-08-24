import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="navbar navbar-expand-lg bg-white border-bottom sticky-top py-2 px-3 shadow-xs">
      <div class="container-fluid p-0">
        <!-- Sidebar Toggle Mobile -->
        <button 
          class="btn btn-outline-secondary d-lg-none me-3 rounded-circle p-2 d-flex align-items-center justify-content-center" 
          type="button" 
          (click)="toggleSidebar.emit()"
          aria-label="Toggle Sidebar">
          <i class="bi bi-list fs-5"></i>
        </button>

        <!-- Brand Title & Tagline -->
        <div class="d-flex align-items-center">
          <div class="brand-badge bg-primary text-white rounded-3 p-2 me-2 shadow-sm d-flex align-items-center justify-content-center" style="width: 38px; height: 38px;">
            <i class="bi bi-lightning-charge-fill fs-5"></i>
          </div>
          <div>
            <span class="navbar-brand fw-extrabold text-dark tracking-tight mb-0 fs-5">Spring<span class="text-primary">Ease</span></span>
            <span class="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill ms-2 fs-7 d-none d-sm-inline-block">Toolkit v1.0</span>
          </div>
        </div>

        <!-- Right User Navigation Bar -->
        <div class="d-flex align-items-center gap-3 ms-auto">
          <!-- Backend Status Indicator -->
          <div class="d-none d-md-flex align-items-center text-muted fs-7 bg-light rounded-pill px-3 py-1 border">
            <span class="status-dot bg-success me-2"></span>
            <span>Mock API Active</span>
          </div>

          <!-- User Profile Dropdown -->
          <div class="dropdown" *ngIf="user">
            <a 
              class="d-flex align-items-center text-decoration-none dropdown-toggle text-dark" 
              href="#" 
              role="button" 
              data-bs-toggle="dropdown" 
              aria-expanded="false">
              <img 
                [src]="user.avatar || 'assets/avatar-placeholder.png'" 
                (error)="user.avatar = 'https://ui-avatars.com/api/?name=' + user.name + '&background=0d6efd&color=fff'"
                alt="User Avatar" 
                class="rounded-circle me-2 border shadow-xs object-fit-cover" 
                width="38" 
                height="38">
              <div class="d-none d-md-block text-start me-1">
                <div class="fw-bold fs-7 lh-1 mb-1">{{ user.name }}</div>
                <small class="text-muted fs-8 d-block lh-1">{{ user.email }}</small>
              </div>
            </a>

            <ul class="dropdown-menu dropdown-menu-end border-0 shadow-lg mt-2 rounded-3 p-2" style="min-width: 220px;">
              <li class="px-3 py-2 border-bottom">
                <div class="fw-bold text-dark">{{ user.name }}</div>
                <small class="text-muted">{{ user.email }}</small>
                <div class="mt-1"><span class="badge bg-success-subtle text-success border border-success-subtle">{{ user.role || 'Spring Developer' }}</span></div>
              </li>
              <li><hr class="dropdown-divider"></li>
              <li>
                <a class="dropdown-item rounded-2 py-2 text-danger" href="javascript:void(0)" (click)="logout()">
                  <i class="bi bi-box-arrow-right me-2"></i>Logout
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      display: inline-block;
    }
    .fs-7 { font-size: 0.85rem; }
    .fs-8 { font-size: 0.75rem; }
    .fw-extrabold { font-weight: 800; }
  `]
})
export class NavbarComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  @Output() toggleSidebar = new EventEmitter<void>();

  get user() {
    return this.authService.currentUserValue;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
