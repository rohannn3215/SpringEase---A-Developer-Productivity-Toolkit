import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="bg-white border-top py-5 mt-auto">
      <div class="container max-mw-1200">
        <div class="row g-4 mb-4">
          <!-- Brand Column -->
          <div class="col-12 col-md-5">
            <div class="d-flex align-items-center mb-2">
              <div class="brand-badge bg-dark text-white rounded-3 p-1.5 me-2 d-flex align-items-center justify-content-center" style="width: 28px; height: 28px;">
                <i class="bi bi-box-seam-fill text-warning fs-7"></i>
              </div>
              <span class="fw-bold text-dark font-monospace fs-5">Spring<span class="text-primary">Ease</span></span>
            </div>
            <p class="text-secondary fs-7 max-w-350 mb-3">
              Developer Productivity Toolkit for Spring Boot. Free, open source, and built for developers.
            </p>
            <span class="badge bg-success-subtle text-success border border-success-subtle font-monospace fs-8">
              <i class="bi bi-heart-fill me-1 text-danger"></i> Free & Open Source (MIT License)
            </span>
          </div>

          <!-- Links Column 1 -->
          <div class="col-6 col-md-3 ms-md-auto">
            <h6 class="fw-bold text-dark font-monospace fs-7 text-uppercase mb-3">Navigation</h6>
            <ul class="list-unstyled font-monospace fs-7 mb-0">
              <li class="mb-2"><a routerLink="/" class="text-muted text-decoration-none hover-primary">Home</a></li>
              <li class="mb-2"><a routerLink="/browse" class="text-muted text-decoration-none hover-primary">Browse Starters</a></li>
              <li class="mb-2"><a routerLink="/docs" class="text-muted text-decoration-none hover-primary">Documentation</a></li>
              <li class="mb-2"><a routerLink="/about" class="text-muted text-decoration-none hover-primary">About SpringEase</a></li>
            </ul>
          </div>

          <!-- Links Column 2 -->
          <div class="col-6 col-md-3">
            <h6 class="fw-bold text-dark font-monospace fs-7 text-uppercase mb-3">Community</h6>
            <ul class="list-unstyled font-monospace fs-7 mb-0">
              <li class="mb-2"><a href="https://github.com/springease" target="_blank" class="text-muted text-decoration-none hover-primary"><i class="bi bi-github me-1"></i> GitHub Repository</a></li>
              <li class="mb-2"><a href="https://mvnrepository.com" target="_blank" class="text-muted text-decoration-none hover-primary"><i class="bi bi-box me-1"></i> Maven Central</a></li>
              <li class="mb-2"><a routerLink="/docs" class="text-muted text-decoration-none hover-primary"><i class="bi bi-journal-code me-1"></i> Developer Guides</a></li>
            </ul>
          </div>
        </div>

        <div class="pt-4 border-top d-flex flex-column flex-sm-row align-items-center justify-content-between text-muted fs-8 font-monospace">
          <p class="mb-2 mb-sm-0">© 2026 SpringEase Open Source Project. Built for Java & Spring Developers.</p>
          <div>
            <span>Powered by Angular 19 & Spring Boot 3</span>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .max-mw-1200 { max-width: 1200px; }
    .max-w-350 { max-width: 350px; }
    .fs-7 { font-size: 0.85rem; }
    .fs-8 { font-size: 0.75rem; }
    .hover-primary:hover { color: #0d6efd !important; }
  `]
})
export class FooterComponent {}
