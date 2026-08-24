import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DependencySnippetComponent } from '../../shared/components/dependency-snippet/dependency-snippet.component';
import { CodeBlockComponent } from '../../shared/components/code-block/code-block.component';

@Component({
  selector: 'app-docs',
  standalone: true,
  imports: [CommonModule, RouterModule, DependencySnippetComponent, CodeBlockComponent],
  template: `
    <div class="bg-white border-bottom py-5">
      <div class="container max-mw-1200">
        <nav aria-label="breadcrumb" class="mb-2">
          <ol class="breadcrumb font-monospace fs-8 mb-0">
            <li class="breadcrumb-item"><a routerLink="/" class="text-decoration-none">SpringEase</a></li>
            <li class="breadcrumb-item active">Documentation</li>
          </ol>
        </nav>
        <h1 class="h2 fw-extrabold text-dark font-monospace tracking-tight mb-1">Developer Documentation</h1>
        <p class="text-muted fs-6 mb-0">Guides, installation instructions, and architecture patterns for SpringEase starters.</p>
      </div>
    </div>

    <!-- Main Docs Grid Layout -->
    <div class="py-5">
      <div class="container max-mw-1200">
        <div class="row g-4">
          <!-- Sidebar Navigation Menu -->
          <div class="col-12 col-md-3">
            <div class="sticky-top" style="top: 80px; z-index: 10;">
              <div class="card border border-slate-200 shadow-sm rounded-4 bg-white p-3">
                <small class="text-uppercase fw-bold text-muted font-monospace fs-8 tracking-wider mb-2 px-2 d-block">Documentation Sections</small>
                <div class="nav flex-column nav-pills font-monospace fs-7 gap-1">
                  <button 
                    class="nav-link text-start py-2 px-3 rounded-3" 
                    [class.active]="activeSection === 'getting-started'"
                    (click)="activeSection = 'getting-started'">
                    1. Getting Started
                  </button>
                  <button 
                    class="nav-link text-start py-2 px-3 rounded-3" 
                    [class.active]="activeSection === 'installation'"
                    (click)="activeSection = 'installation'">
                    2. Installation
                  </button>
                  <button 
                    class="nav-link text-start py-2 px-3 rounded-3" 
                    [class.active]="activeSection === 'auth'"
                    (click)="activeSection = 'auth'">
                    3. Auth Starter
                  </button>
                  <button 
                    class="nav-link text-start py-2 px-3 rounded-3" 
                    [class.active]="activeSection === 'validation'"
                    (click)="activeSection = 'validation'">
                    4. Validation Starter
                  </button>
                  <button 
                    class="nav-link text-start py-2 px-3 rounded-3" 
                    [class.active]="activeSection === 'response'"
                    (click)="activeSection = 'response'">
                    5. Response Starter
                  </button>
                  <button 
                    class="nav-link text-start py-2 px-3 rounded-3" 
                    [class.active]="activeSection === 'pdf'"
                    (click)="activeSection = 'pdf'">
                    6. PDF Starter
                  </button>
                  <button 
                    class="nav-link text-start py-2 px-3 rounded-3" 
                    [class.active]="activeSection === 'excel'"
                    (click)="activeSection = 'excel'">
                    7. Excel Starter
                  </button>
                  <button 
                    class="nav-link text-start py-2 px-3 rounded-3" 
                    [class.active]="activeSection === 'faq'"
                    (click)="activeSection = 'faq'">
                    8. FAQ & Licensing
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Documentation Section Content -->
          <div class="col-12 col-md-9">
            <!-- 1. Getting Started -->
            <div *ngIf="activeSection === 'getting-started'" class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 p-md-5">
              <h3 class="fw-bold text-dark font-monospace mb-3">1. Getting Started with SpringEase</h3>
              <p class="text-secondary fs-6">
                SpringEase is a suite of lightweight open-source Spring Boot starters engineered to eliminate enterprise boilerplate code. Each starter is self-contained and auto-configures bean dependencies when included in your <code>pom.xml</code> or <code>build.gradle</code>.
              </p>

              <h5 class="fw-bold text-dark font-monospace mt-4 mb-2">Prerequisites</h5>
              <ul class="fs-7 text-secondary mb-4">
                <li>Java Development Kit (JDK) 17 or higher (Java 21 LTS supported)</li>
                <li>Spring Boot 3.0.0 or higher</li>
                <li>Apache Maven 3.8+ or Gradle 7.x+</li>
              </ul>

              <h5 class="fw-bold text-dark font-monospace mt-4 mb-2">Core Philosophy</h5>
              <p class="text-secondary fs-7">
                SpringEase starters adhere to Spring Boot's <em>convention over configuration</em> standard. Simply declare the starter dependency and SpringEase automatically sets up security chains, exception handlers, response wrappers, and document generators.
              </p>
            </div>

            <!-- 2. Installation -->
            <div *ngIf="activeSection === 'installation'" class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 p-md-5">
              <h3 class="fw-bold text-dark font-monospace mb-3">2. Installation & Dependency Setup</h3>
              <p class="text-secondary fs-6 mb-4">
                Add SpringEase modules directly from Maven Central. Below is an example of adding the <code>springease-response-starter</code>:
              </p>

              <app-dependency-snippet
                [maven]="{ groupId: 'com.springease', artifactId: 'springease-response-starter', version: '1.0.0' }"
                gradle="implementation 'com.springease:springease-response-starter:1.0.0'">
              </app-dependency-snippet>
            </div>

            <!-- 3. Auth Starter -->
            <div *ngIf="activeSection === 'auth'" class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 p-md-5">
              <h3 class="fw-bold text-dark font-monospace mb-3">3. Authentication Starter Guide</h3>
              <p class="text-secondary fs-6">
                The <code>springease-auth-starter</code> auto-configures Spring Security with JWT token validation, BCrypt password hashing, and token filtering.
              </p>

              <app-code-block 
                code="package com.example.demo.config;

import com.springease.auth.annotation.EnableSpringEaseAuth;
import org.springframework.context.annotation.Configuration;

@Configuration
@EnableSpringEaseAuth
public class SecurityConfig {
    // SpringEase configures JwtTokenProvider and SecurityFilterChain automatically
}" 
                title="Spring Security Configuration">
              </app-code-block>
            </div>

            <!-- 4. Validation Starter -->
            <div *ngIf="activeSection === 'validation'" class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 p-md-5">
              <h3 class="fw-bold text-dark font-monospace mb-3">4. Validation Starter Guide</h3>
              <p class="text-secondary fs-6 mb-3">
                Use custom enterprise annotations like <code>&#64;StrongPassword</code> and <code>&#64;Phone</code>:
              </p>

              <app-code-block 
                code="public class UserRegistrationDto {

    @NotBlank
    private String name;

    @Email
    private String email;

    @Phone
    private String phone;

    @StrongPassword
    private String password;
}" 
                title="Jakarta Validation DTO Example">
              </app-code-block>
            </div>

            <!-- 5. Response Starter -->
            <div *ngIf="activeSection === 'response'" class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 p-md-5">
              <h3 class="fw-bold text-dark font-monospace mb-3">5. Response Starter Guide</h3>
              <p class="text-secondary fs-6 mb-3">
                Return unified <code>ApiResponse&lt;T&gt;</code> envelope objects:
              </p>

              <app-code-block 
                code="@GetMapping('/{id}')
public ApiResponse<UserDto> getUser(@PathVariable Long id) {
    UserDto user = userService.findById(id);
    return ApiResponse.success('User retrieved successfully', user);
}" 
                title="Controller Endpoint Example">
              </app-code-block>
            </div>

            <!-- 6. PDF Starter -->
            <div *ngIf="activeSection === 'pdf'" class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 p-md-5">
              <h3 class="fw-bold text-dark font-monospace mb-3">6. PDF Generator Starter Guide</h3>
              <p class="text-secondary fs-6 mb-3">
                Render dynamic byte arrays or streaming PDF streams:
              </p>

              <app-code-block 
                code="byte[] pdfBytes = pdfService.renderInvoice(invoiceData);
return ResponseEntity.ok()
        .contentType(MediaType.APPLICATION_PDF)
        .body(pdfBytes);" 
                title="Streaming PDF Endpoint">
              </app-code-block>
            </div>

            <!-- 7. Excel Starter -->
            <div *ngIf="activeSection === 'excel'" class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 p-md-5">
              <h3 class="fw-bold text-dark font-monospace mb-3">7. Excel Starter Guide</h3>
              <p class="text-secondary fs-6 mb-3">
                Parse <code>MultipartFile</code> spreadsheet streams into DTO lists with validation reports:
              </p>

              <app-code-block 
                code="ExcelImportResult<EmployeeDto> result = ExcelImporter.parse(file, EmployeeDto.class);
System.out.println('Valid rows: ' + result.getValidRows());" 
                title="Excel Batch Import">
              </app-code-block>
            </div>

            <!-- 8. FAQ -->
            <div *ngIf="activeSection === 'faq'" class="card border border-slate-200 shadow-sm rounded-4 bg-white p-4 p-md-5">
              <h3 class="fw-bold text-dark font-monospace mb-4">8. Frequently Asked Questions (FAQ)</h3>

              <div class="mb-4">
                <h5 class="fw-bold text-dark font-monospace fs-6">Q: Is SpringEase free for commercial use?</h5>
                <p class="text-secondary fs-7 mb-0">
                  Yes. SpringEase is licensed under the open-source MIT License. You can freely use, modify, and distribute it in private or commercial applications.
                </p>
              </div>

              <div class="mb-4">
                <h5 class="fw-bold text-dark font-monospace fs-6">Q: Does SpringEase require website authentication to download starters?</h5>
                <p class="text-secondary fs-7 mb-0">
                  No. The SpringEase website is completely public. Starters are published directly on Maven Central.
                </p>
              </div>

              <div class="mb-4">
                <h5 class="fw-bold text-dark font-monospace fs-6">Q: Which Spring Boot versions are supported?</h5>
                <p class="text-secondary fs-7 mb-0">
                  SpringEase v1.0.0 supports Spring Boot 3.0.0 through 3.3.x on Java 17+.
                </p>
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
    .fs-8 { font-size: 0.75rem; }
    .fw-extrabold { font-weight: 800; }
    .nav-pills .nav-link {
      color: #475569;
      font-weight: 500;
    }
    .nav-pills .nav-link:hover {
      background-color: #f1f5f9;
      color: #0f172a;
    }
    .nav-pills .nav-link.active {
      background-color: #0f172a;
      color: #ffffff;
    }
    .border-slate-200 { border-color: #e2e8f0; }
  `]
})
export class DocsComponent {
  activeSection = 'getting-started';
}
