import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ModuleService } from '../../core/services/module.service';
import { SpringEaseModule } from '../../core/models/module.model';
import { DependencySnippetComponent } from '../../shared/components/dependency-snippet/dependency-snippet.component';
import { CodeBlockComponent } from '../../shared/components/code-block/code-block.component';

@Component({
  selector: 'app-module-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, DependencySnippetComponent, CodeBlockComponent],
  template: `
    <div *ngIf="module" class="bg-white border-bottom py-5">
      <div class="container max-mw-1200">
        <!-- Breadcrumb Navigation -->
        <nav aria-label="breadcrumb" class="mb-3">
          <ol class="breadcrumb font-monospace fs-8 mb-0">
            <li class="breadcrumb-item"><a routerLink="/" class="text-decoration-none">SpringEase</a></li>
            <li class="breadcrumb-item"><a routerLink="/browse" class="text-decoration-none">Browse</a></li>
            <li class="breadcrumb-item active">{{ module.name }}</li>
          </ol>
        </nav>

        <!-- Module Title Header -->
        <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-3">
          <div>
            <div class="d-flex align-items-center gap-2 mb-2">
              <span class="badge bg-primary-subtle text-primary border border-primary-subtle font-monospace">{{ module.category }}</span>
              <span class="badge bg-light text-muted border font-monospace fs-8">v{{ module.version }}</span>
              <span class="badge bg-success-subtle text-success border border-success-subtle font-monospace">MIT License</span>
            </div>
            <h1 class="h2 fw-extrabold text-dark font-monospace tracking-tight mb-1">{{ module.name }}</h1>
            <div class="text-secondary fs-6 fw-medium">{{ module.title }}</div>
          </div>

          <div class="d-flex gap-2">
            <a [href]="module.githubUrl" target="_blank" class="btn btn-outline-dark rounded-pill px-4 font-monospace fs-7">
              <i class="bi bi-github me-1"></i> View Source
            </a>
          </div>
        </div>

        <p class="text-muted fs-6 max-w-800 mb-0">{{ module.fullDescription }}</p>
      </div>
    </div>

    <!-- Main Content Area -->
    <div *ngIf="module" class="py-5">
      <div class="container max-mw-1200">
        <div class="row g-4">
          <!-- Main Details Left Side -->
          <div class="col-12 col-lg-8">
            <!-- 1. Dependency Snippet -->
            <div class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 mb-4">
              <h5 class="fw-bold text-dark font-monospace mb-3">
                <i class="bi bi-download text-primary me-2"></i>Installation / Dependency
              </h5>
              <p class="text-muted fs-7 mb-3">
                Add this starter dependency to your project build configuration to enable auto-configured SpringEase capabilities:
              </p>

              <app-dependency-snippet 
                [maven]="module.mavenDependency" 
                [gradle]="module.gradleDependency">
              </app-dependency-snippet>
            </div>

            <!-- 2. Features Section -->
            <div class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 mb-4">
              <h5 class="fw-bold text-dark font-monospace mb-3">
                <i class="bi bi-check-circle-fill text-success me-2"></i>Key Features & Capabilities
              </h5>
              <ul class="list-group list-group-flush fs-7">
                <li *ngFor="let feat of module.features" class="list-group-item bg-transparent px-0 py-2.5 d-flex align-items-start">
                  <i class="bi bi-check2 text-success me-2 fs-5 lh-1"></i>
                  <span class="text-dark fw-medium">{{ feat }}</span>
                </li>
              </ul>
            </div>

            <!-- 3. Usage Code Example -->
            <div class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 mb-4">
              <h5 class="fw-bold text-dark font-monospace mb-3">
                <i class="bi bi-code-square text-info me-2"></i>Usage Example
              </h5>
              <p class="text-muted fs-7 mb-3">
                Example Java / Spring Boot configuration and class usage:
              </p>

              <app-code-block 
                [code]="module.usageExample" 
                language="java" 
                title="Spring Boot Configuration Example">
              </app-code-block>
            </div>

            <!-- 4. Key Classes & Interfaces -->
            <div class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4">
              <h5 class="fw-bold text-dark font-monospace mb-3">
                <i class="bi bi-layers-fill text-warning me-2"></i>Exposed Classes & Interfaces
              </h5>
              <div class="table-responsive">
                <table class="table table-hover align-middle mb-0 fs-7">
                  <thead class="table-light font-monospace fs-8">
                    <tr>
                      <th scope="col">Class / Interface</th>
                      <th scope="col">Type</th>
                      <th scope="col">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let cls of module.keyClasses">
                      <td class="fw-bold font-monospace text-primary">{{ cls.name }}</td>
                      <td>
                        <span class="badge" [ngClass]="cls.type === 'Class' ? 'bg-primary-subtle text-primary' : 'bg-warning-subtle text-warning-emphasis'">
                          {{ cls.type }}
                        </span>
                      </td>
                      <td class="text-muted fs-7">{{ cls.description }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Right Sidebar Specs -->
          <div class="col-12 col-lg-4">
            <div class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 mb-4">
              <h6 class="fw-bold text-dark font-monospace fs-7 text-uppercase mb-3 pb-2 border-bottom">Module Specs</h6>

              <div class="mb-3">
                <small class="text-muted font-monospace fs-8 uppercase d-block mb-1">Group ID</small>
                <div class="fw-bold font-monospace text-dark fs-7">com.springease</div>
              </div>

              <div class="mb-3">
                <small class="text-muted font-monospace fs-8 uppercase d-block mb-1">Artifact ID</small>
                <div class="fw-bold font-monospace text-primary fs-7">{{ module.mavenDependency.artifactId || module.id }}</div>
              </div>

              <div class="mb-3">
                <small class="text-muted font-monospace fs-8 uppercase d-block mb-1">Latest Version</small>
                <div class="fw-bold font-monospace text-dark fs-7">v{{ module.version }}</div>
              </div>

              <div class="mb-3">
                <small class="text-muted font-monospace fs-8 uppercase d-block mb-1">Spring Boot Support</small>
                <div class="fw-bold font-monospace text-dark fs-7">3.0.0 – 3.3.x</div>
              </div>

              <div class="mb-3">
                <small class="text-muted font-monospace fs-8 uppercase d-block mb-1">JDK Compatibility</small>
                <div class="fw-bold font-monospace text-dark fs-7">Java 17, 21+</div>
              </div>

              <div class="pt-3 border-top">
                <a routerLink="/docs" class="btn btn-outline-primary w-100 rounded-pill font-monospace fs-7">
                  View Full Documentation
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
    .max-w-800 { max-width: 800px; }
    .fs-7 { font-size: 0.88rem; }
    .fs-8 { font-size: 0.75rem; }
    .fw-extrabold { font-weight: 800; }
    .border-slate-200 { border-color: #e2e8f0; }
  `]
})
export class ModuleDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private moduleService = inject(ModuleService);

  module: SpringEaseModule | undefined;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('moduleName');
      if (id) {
        this.moduleService.getModuleById(id).subscribe(m => {
          if (m) {
            this.module = m;
          } else {
            this.router.navigate(['/browse']);
          }
        });
      }
    });
  }
}
