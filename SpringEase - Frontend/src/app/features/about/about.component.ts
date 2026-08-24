import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="bg-white border-bottom py-5">
      <div class="container max-mw-1200">
        <nav aria-label="breadcrumb" class="mb-2">
          <ol class="breadcrumb font-monospace fs-8 mb-0">
            <li class="breadcrumb-item"><a routerLink="/" class="text-decoration-none">SpringEase</a></li>
            <li class="breadcrumb-item active">About</li>
          </ol>
        </nav>
        <h1 class="h2 fw-extrabold text-dark font-monospace tracking-tight mb-1">About SpringEase</h1>
        <p class="text-muted fs-6 mb-0">An open-source developer productivity toolkit built for Java and Spring Boot developers.</p>
      </div>
    </div>

    <div class="py-5">
      <div class="container max-mw-1200">
        <div class="row g-4 justify-content-center">
          <div class="col-12 col-lg-9">
            <!-- 1. What is SpringEase -->
            <div class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 p-md-5 mb-4">
              <h4 class="fw-bold text-dark font-monospace mb-3">What is SpringEase?</h4>
              <p class="text-secondary fs-6 leading-relaxed">
                <strong>SpringEase</strong> is an open-source suite of production-ready Spring Boot starters. 
                Instead of rewriting JWT security logic, global exception handlers, validation constraint annotations, 
                PDF template engines, and Excel parsers for every new microservice, SpringEase packages these common 
                backend capabilities into modular, auto-configured Maven dependencies.
              </p>
            </div>

            <!-- 2. Why Was It Created -->
            <div class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 p-md-5 mb-4">
              <h4 class="fw-bold text-dark font-monospace mb-3">Why Was SpringEase Created?</h4>
              <p class="text-secondary fs-6 leading-relaxed mb-3">
                In enterprise Java application development, developers spend up to 30% of project setup time configuring boilerplate:
              </p>
              <ul class="fs-7 text-secondary mb-4">
                <li class="mb-2">Configuring Spring Security filter chains, JWT token extraction, and password encoders.</li>
                <li class="mb-2">Creating custom <code>&#64;ControllerAdvice</code> exception handlers and standardized <code>ApiResponse&lt;T&gt;</code> DTO wrappers.</li>
                <li class="mb-2">Writing custom regex validators for passwords, phone numbers, and cross-field matching.</li>
                <li class="mb-2">Setting up Apache POI or iText document generation streams.</li>
              </ul>
              <p class="text-secondary fs-6 leading-relaxed mb-0">
                SpringEase solves this problem by providing <strong>zero-boilerplate, plug-and-play starters</strong> that conform to official Spring Boot auto-configuration conventions.
              </p>
            </div>

            <!-- 3. Who is it For & Open Source Philosophy -->
            <div class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 p-md-5">
              <h4 class="fw-bold text-dark font-monospace mb-3">Open-Source Philosophy</h4>
              <p class="text-secondary fs-6 leading-relaxed mb-4">
                SpringEase is 100% free and open-source under the <strong>MIT License</strong>. We believe in providing high-quality, transparent developer tools without paywalls, user registration, or proprietary lock-in.
              </p>

              <div class="row g-3">
                <div class="col-12 col-md-6">
                  <div class="p-3 rounded-3 bg-light border">
                    <h6 class="fw-bold text-dark font-monospace mb-1"><i class="bi bi-person-workspace text-primary me-2"></i>For Developers</h6>
                    <small class="text-muted fs-7">Accelerate personal and course project development in minutes.</small>
                  </div>
                </div>
                <div class="col-12 col-md-6">
                  <div class="p-3 rounded-3 bg-light border">
                    <h6 class="fw-bold text-dark font-monospace mb-1"><i class="bi bi-building text-success me-2"></i>For Enterprises</h6>
                    <small class="text-muted fs-7">Standardize microservice REST responses and security across teams.</small>
                  </div>
                </div>
              </div>

              <div class="mt-4 pt-3 border-top d-flex gap-3">
                <a routerLink="/browse" class="btn btn-primary rounded-pill px-4 font-monospace fs-7">
                  Explore Modules <i class="bi bi-arrow-right me-1"></i>
                </a>
                <a href="https://github.com/springease" target="_blank" class="btn btn-outline-dark rounded-pill px-4 font-monospace fs-7">
                  <i class="bi bi-github me-1"></i> Star on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .max-mw-1200 { max-width: 1200px; }
    .fs-7 { font-size: 0.88rem; }
    .fw-extrabold { font-weight: 800; }
    .border-slate-200 { border-color: #e2e8f0; }
  `]
})
export class AboutComponent {}
