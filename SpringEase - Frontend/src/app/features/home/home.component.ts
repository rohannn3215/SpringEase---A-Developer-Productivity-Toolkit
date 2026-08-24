import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ModuleService } from '../../core/services/module.service';
import { SpringEaseModule } from '../../core/models/module.model';
import { ModuleCardComponent } from '../../shared/components/module-card/module-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ModuleCardComponent],
  template: `
    <!-- Hero Section -->
    <section class="bg-white border-bottom py-5 py-lg-6 position-relative overflow-hidden">
      <div class="container max-mw-1200 py-4">
        <div class="row align-items-center justify-content-center text-center">
          <div class="col-12 col-lg-10">
            <!-- Badge Banner -->
            <div class="d-inline-flex align-items-center gap-2 px-3 py-1.5 rounded-pill bg-light border border-slate-200 mb-4 shadow-2xs">
              <span class="badge bg-primary text-white rounded-pill font-monospace">v1.0.0</span>
              <span class="text-secondary fs-7 font-monospace fw-medium">Open Source Spring Boot Starter Catalog</span>
            </div>

            <!-- Main Heading -->
            <h1 class="display-4 fw-extrabold text-dark tracking-tight mb-3">
              Spring<span class="text-primary">Ease</span>
            </h1>
            <h2 class="h3 text-secondary fw-semibold mb-4 tracking-tight">
              Developer Productivity Toolkit for Spring Boot
            </h2>

            <!-- Description -->
            <p class="lead text-muted max-w-700 mx-auto mb-5 fs-6 lh-lg">
              Reusable Spring Boot starters for common backend functionality. Free, open source, and built for developers. Accelerate enterprise Spring Boot applications with zero boilerplate security, validation, REST responses, PDF rendering, and Excel import capabilities.
            </p>

            <!-- Action Buttons -->
            <div class="d-flex flex-wrap align-items-center justify-content-center gap-3">
              <a routerLink="/browse" class="btn btn-primary btn-lg rounded-pill px-5 py-3 fw-bold font-monospace shadow-sm fs-7">
                Browse Toolkit <i class="bi bi-arrow-right ms-2"></i>
              </a>
              <a routerLink="/docs" class="btn btn-outline-dark btn-lg rounded-pill px-5 py-3 fw-semibold font-monospace fs-7">
                Documentation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Quick Stats Bar -->
    <section class="bg-light border-bottom py-3">
      <div class="container max-mw-1200">
        <div class="row text-center g-3 font-monospace fs-7">
          <div class="col-6 col-md-3">
            <span class="text-muted">License: </span>
            <strong class="text-dark">MIT Open Source</strong>
          </div>
          <div class="col-6 col-md-3">
            <span class="text-muted">Target: </span>
            <strong class="text-dark">Spring Boot 3.x / Java 17+</strong>
          </div>
          <div class="col-6 col-md-3">
            <span class="text-muted">Starters: </span>
            <strong class="text-dark">5 Production Starters</strong>
          </div>
          <div class="col-6 col-md-3">
            <span class="text-muted">Setup Time: </span>
            <strong class="text-dark">&lt; 2 Minutes</strong>
          </div>
        </div>
      </div>
    </section>

    <!-- SpringEase Modules Section -->
    <section class="py-5 py-lg-6">
      <div class="container max-mw-1200">
        <div class="d-flex flex-column flex-md-row align-items-md-end justify-content-between mb-4 pb-2">
          <div>
            <h3 class="fw-bold text-dark font-monospace tracking-tight mb-1">SpringEase Modules</h3>
            <p class="text-muted fs-6 mb-0">Production-ready Spring Boot starter dependencies ready for your <code>pom.xml</code></p>
          </div>
          <a routerLink="/browse" class="btn btn-outline-primary rounded-pill px-4 fw-semibold font-monospace fs-7 mt-3 mt-md-0">
            View All Starters <i class="bi bi-arrow-right me-1"></i>
          </a>
        </div>

        <div class="row g-4">
          <div *ngFor="let module of modules" class="col-12 col-md-6 col-lg-4">
            <app-module-card [module]="module"></app-module-card>
          </div>
        </div>
      </div>
    </section>

    <!-- Feature Value Props Section -->
    <section class="bg-white border-top py-5 py-lg-6">
      <div class="container max-mw-1200">
        <div class="text-center max-w-600 mx-auto mb-5">
          <h3 class="fw-bold text-dark font-monospace tracking-tight mb-2">Why Developers Choose SpringEase</h3>
          <p class="text-muted fs-6">Eliminate repetitive boilerplate code across your Spring Boot microservices.</p>
        </div>

        <div class="row g-4">
          <div class="col-12 col-md-4">
            <div class="p-4 rounded-4 bg-light border border-slate-200 h-100">
              <div class="rounded-3 p-3 bg-primary text-white d-inline-flex mb-3 shadow-xs">
                <i class="bi bi-lightning-charge-fill fs-4"></i>
              </div>
              <h5 class="fw-bold text-dark mb-2">Zero Boilerplate</h5>
              <p class="text-secondary fs-7 mb-0">
                Drop in auto-configured starters for Spring Security JWT, global exception handlers, and standard REST envelope builders.
              </p>
            </div>
          </div>

          <div class="col-12 col-md-4">
            <div class="p-4 rounded-4 bg-light border border-slate-200 h-100">
              <div class="rounded-3 p-3 bg-success text-white d-inline-flex mb-3 shadow-xs">
                <i class="bi bi-shield-check fs-4"></i>
              </div>
              <h5 class="fw-bold text-dark mb-2">Enterprise Validation</h5>
              <p class="text-secondary fs-7 mb-0">
                Pre-built annotations like <code>&#64;StrongPassword</code> and <code>&#64;Phone</code> with clean 400 Bad Request error payload mapping.
              </p>
            </div>
          </div>

          <div class="col-12 col-md-4">
            <div class="p-4 rounded-4 bg-light border border-slate-200 h-100">
              <div class="rounded-3 p-3 bg-info text-white d-inline-flex mb-3 shadow-xs">
                <i class="bi bi-file-earmark-code-fill fs-4"></i>
              </div>
              <h5 class="fw-bold text-dark mb-2">PDF & Excel Engines</h5>
              <p class="text-secondary fs-7 mb-0">
                Stream dynamic PDF invoices and reports directly, or parse bulk <code>.xlsx</code> spreadsheets with row-by-row validation logs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .max-mw-1200 { max-width: 1200px; }
    .max-w-700 { max-width: 700px; }
    .max-w-600 { max-width: 600px; }
    .fw-extrabold { font-weight: 800; }
    .fs-7 { font-size: 0.88rem; }
    .border-slate-200 { border-color: #e2e8f0; }
  `]
})
export class HomeComponent implements OnInit {
  private moduleService = inject(ModuleService);

  modules: SpringEaseModule[] = [];

  ngOnInit(): void {
    this.moduleService.getModules().subscribe(list => {
      this.modules = list;
    });
  }
}
