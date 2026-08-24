import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="sidebar-wrapper bg-white border-end d-flex flex-column" [class.show-mobile]="isOpen">
      <!-- Sidebar Header (Mobile Close) -->
      <div class="d-flex align-items-center justify-content-between p-3 d-lg-none border-bottom">
        <div class="fw-bold text-dark fs-5">Menu</div>
        <button class="btn-close" (click)="closeSidebar.emit()"></button>
      </div>

      <!-- Capability Navigation Links -->
      <div class="px-3 py-3 flex-grow-1 overflow-auto">
        <small class="text-uppercase fw-bold text-muted fs-8 tracking-wider mb-2 px-2 d-block">Main Navigation</small>
        <ul class="nav nav-pills flex-column gap-1">
          <li class="nav-item">
            <a class="nav-link py-2 px-3 rounded-3 d-flex align-items-center" routerLink="/dashboard" routerLinkActive="active" (click)="onNavClick()">
              <i class="bi bi-speedometer2 me-3 fs-5"></i>
              <span>Dashboard</span>
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link py-2 px-3 rounded-3 d-flex align-items-center" routerLink="/employees" routerLinkActive="active" (click)="onNavClick()">
              <i class="bi bi-people-fill me-3 fs-5"></i>
              <span>Employees CRUD</span>
            </a>
          </li>
        </ul>

        <small class="text-uppercase fw-bold text-muted fs-8 tracking-wider mt-4 mb-2 px-2 d-block">SpringEase Starters</small>
        <ul class="nav nav-pills flex-column gap-1">
          <li class="nav-item">
            <a class="nav-link py-2 px-3 rounded-3 d-flex align-items-center" routerLink="/validation" routerLinkActive="active" (click)="onNavClick()">
              <i class="bi bi-shield-check me-3 fs-5 text-warning"></i>
              <span>Validation Starter</span>
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link py-2 px-3 rounded-3 d-flex align-items-center" routerLink="/api-response" routerLinkActive="active" (click)="onNavClick()">
              <i class="bi bi-code-square me-3 fs-5 text-info"></i>
              <span>API Response Starter</span>
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link py-2 px-3 rounded-3 d-flex align-items-center" routerLink="/pdf-generator" routerLinkActive="active" (click)="onNavClick()">
              <i class="bi bi-file-earmark-pdf-fill me-3 fs-5 text-danger"></i>
              <span>PDF Generator</span>
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link py-2 px-3 rounded-3 d-flex align-items-center" routerLink="/excel-import" routerLinkActive="active" (click)="onNavClick()">
              <i class="bi bi-file-earmark-excel-fill me-3 fs-5 text-success"></i>
              <span>Excel Import</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Sidebar Footer -->
      <div class="p-3 border-top bg-light-subtle">
        <div class="card border-0 bg-primary-subtle text-primary p-3 rounded-3 mb-2">
          <div class="fw-bold fs-7 mb-1"><i class="bi bi-info-circle-fill me-1"></i> Spring Boot Ready</div>
          <small class="fs-8 text-primary-emphasis opacity-75">Connects to Spring REST Controllers using ApiResponse&lt;T&gt; architecture.</small>
        </div>
        <button class="btn btn-outline-danger w-100 rounded-3 py-2 fw-semibold d-flex align-items-center justify-content-center" (click)="logout()">
          <i class="bi bi-box-arrow-right me-2"></i>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar-wrapper {
      width: 260px;
      height: calc(100vh - 60px);
      position: sticky;
      top: 60px;
      z-index: 1000;
      transition: all 0.3s ease;
    }
    .fs-8 { font-size: 0.72rem; letter-spacing: 0.5px; }
    .nav-link {
      color: #475569;
      font-weight: 500;
      transition: all 0.2s ease;
    }
    .nav-link:hover {
      background-color: #f1f5f9;
      color: #0f172a;
    }
    .nav-link.active {
      background-color: #0d6efd;
      color: #ffffff !important;
      font-weight: 600;
      box-shadow: 0 4px 12px rgba(13, 110, 253, 0.25);
    }
    .nav-link.active i {
      color: #ffffff !important;
    }

    @media (max-width: 991.98px) {
      .sidebar-wrapper {
        position: fixed;
        top: 0;
        left: -280px;
        height: 100vh;
        width: 280px;
        z-index: 1090;
        box-shadow: 0 0 20px rgba(0,0,0,0.15);
      }
      .sidebar-wrapper.show-mobile {
        left: 0;
      }
    }
  `]
})
export class SidebarComponent {
  @Input() isOpen = false;
  @Output() closeSidebar = new EventEmitter<void>();

  private authService = inject(AuthService);
  private router = inject(Router);

  onNavClick(): void {
    if (window.innerWidth < 992) {
      this.closeSidebar.emit();
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
