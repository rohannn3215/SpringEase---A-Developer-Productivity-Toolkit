import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="navbar navbar-expand-lg bg-white border-bottom sticky-top py-2.5 px-3">
      <div class="container max-mw-1200">
        <!-- Logo Brand -->
        <a class="navbar-brand d-flex align-items-center me-4" routerLink="/">
          <div class="brand-badge bg-dark text-white rounded-3 p-2 me-2 shadow-xs d-flex align-items-center justify-content-center" style="width: 34px; height: 34px;">
            <i class="bi bi-box-seam-fill text-warning fs-6"></i>
          </div>
          <span class="fw-bold text-dark font-monospace tracking-tight fs-5">Spring<span class="text-primary">Ease</span></span>
          <span class="badge bg-light text-muted border rounded-pill ms-2 font-monospace fs-8">v1.0.0</span>
        </a>

        <!-- Mobile Toggle Button -->
        <button 
          class="navbar-toggler border-0 p-2" 
          type="button" 
          (click)="isMenuOpen = !isMenuOpen" 
          aria-expanded="false" 
          aria-label="Toggle navigation">
          <i class="bi bi-list fs-4"></i>
        </button>

        <!-- Navbar Links -->
        <div class="collapse navbar-collapse" [class.show]="isMenuOpen">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0 font-monospace fs-7 gap-lg-2">
            <li class="nav-item">
              <a class="nav-link px-3 rounded-2" routerLink="/browse" routerLinkActive="active" (click)="isMenuOpen = false">
                Browse Toolkit
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link px-3 rounded-2" routerLink="/docs" routerLinkActive="active" (click)="isMenuOpen = false">
                Documentation
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link px-3 rounded-2" routerLink="/about" routerLinkActive="active" (click)="isMenuOpen = false">
                About
              </a>
            </li>
          </ul>

          <!-- Right Action: GitHub Button -->
          <div class="d-flex align-items-center gap-2 mt-3 mt-lg-0">
            <a 
              href="https://github.com/springease" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn btn-outline-dark rounded-pill px-3 py-1.5 fw-semibold font-monospace fs-7 d-flex align-items-center">
              <i class="bi bi-github me-2 fs-6"></i>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .fs-7 { font-size: 0.88rem; }
    .fs-8 { font-size: 0.72rem; }
    .nav-link {
      color: #475569;
      font-weight: 500;
      transition: all 0.15s ease;
    }
    .nav-link:hover {
      color: #0f172a;
      background-color: #f8fafc;
    }
    .nav-link.active {
      color: #0d6efd !important;
      font-weight: 600;
      background-color: #f0f6ff;
    }
    .max-mw-1200 { max-width: 1200px; }
  `]
})
export class HeaderComponent {
  isMenuOpen = false;
}
