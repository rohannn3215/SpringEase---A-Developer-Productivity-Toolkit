import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ModuleCategory, SpringEaseModule } from '../models/module.model';

@Injectable({
  providedIn: 'root'
})
export class ModuleService {
  private modules: SpringEaseModule[] = [
    {
      id: 'springease-auth-starter',
      name: 'springease-auth-starter',
      title: 'Authentication & Security Starter',
      version: '1.0.0',
      category: 'Security',
      shortDescription: 'JWT authentication, BCrypt password hashing, security filters, and token management utilities for Spring Security.',
      fullDescription: 'The SpringEase Auth Starter provides a complete, production-ready JWT authentication layer for Spring Boot applications. It includes auto-configured SecurityFilterChain, token generation, refresh token management, BCrypt password encoding, and ready-to-use AuthControllers.',
      tags: ['Spring Security', 'JWT', 'BCrypt', 'OAuth2', 'Bearer Token'],
      mavenDependency: {
        groupId: 'com.springease',
        artifactId: 'springease-auth-starter',
        version: '1.0.0'
      },
      gradleDependency: "implementation 'com.springease:springease-auth-starter:1.0.0'",
      githubUrl: 'https://github.com/springease/springease-auth-starter',
      lastUpdated: '2026-08-20',
      downloadCount: 14200,
      features: [
        'Stateless JWT Token Generation and Verification',
        'Auto-configured Spring Security Filter Chain',
        'Built-in UserDetailsService and AuthenticationManager beans',
        'BCrypt password encoder configuration',
        'Pre-built Login, Register, and Token Refresh DTOs'
      ],
      keyClasses: [
        { name: 'JwtTokenProvider', type: 'Class', description: 'Utility class for creating, parsing, and validating JWT tokens.' },
        { name: 'JwtAuthenticationFilter', type: 'Class', description: 'Per-request HTTP filter that extracts and validates Bearer tokens.' },
        { name: 'SpringEaseUserDetailsService', type: 'Interface', description: 'Spring Security UserDetailsService contract for loading user credentials.' },
        { name: 'EnableSpringEaseAuth', type: 'Annotation', description: 'Annotation to enable SpringEase security auto-configuration.' }
      ],
      usageExample: `package com.example.demo.config;

import com.springease.auth.annotation.EnableSpringEaseAuth;
import org.springframework.context.annotation.Configuration;

@Configuration
@EnableSpringEaseAuth
public class SecurityConfig {
    // SpringEase automatically configures JWT SecurityFilterChain,
    // AuthenticationManager, and PasswordEncoder beans.
}`
    },

    {
      id: 'springease-validation-starter',
      name: 'springease-validation-starter',
      title: 'Validation & Constraint Starter',
      version: '1.0.0',
      category: 'Validation',
      shortDescription: 'Reusable validation annotations, custom constraints, and DTO validation utilities.',
      fullDescription: 'SpringEase Validation Starter extends Jakarta Bean Validation with common enterprise rules like strong password regex, phone formatters, matching fields, and clean field error mappers.',
      tags: ['Validation', 'Hibernate Validator', 'Jakarta', 'DTO Constraints'],
      mavenDependency: {
        groupId: 'com.springease',
        artifactId: 'springease-validation-starter',
        version: '1.0.0'
      },
      gradleDependency: "implementation 'com.springease:springease-validation-starter:1.0.0'",
      githubUrl: 'https://github.com/springease/springease-validation-starter',
      lastUpdated: '2026-08-18',
      downloadCount: 9800,
      features: [
        'Custom annotations: @StrongPassword, @Phone, @FieldMatch',
        'Automatic DTO validation error extractor',
        'Localized error message interpolation templates',
        'Cross-field validation helper interfaces',
        'Zero-boilerplate integration with @Valid and @Validated'
      ],
      keyClasses: [
        { name: '@StrongPassword', type: 'Annotation', description: 'Enforces uppercase, lowercase, digit, and special char constraint.' },
        { name: '@Phone', type: 'Annotation', description: 'Validates 10-digit international/national phone number regex.' },
        { name: '@FieldMatch', type: 'Annotation', description: 'Class-level constraint to ensure two fields (e.g. password & confirm) match.' },
        { name: 'ValidationErrorUtils', type: 'Class', description: 'Utility to map BindingResult errors into key-value maps.' }
      ],
      usageExample: `package com.example.demo.dto;

import com.springease.validation.annotation.StrongPassword;
import com.springease.validation.annotation.Phone;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class RegisterRequest {

    @NotBlank(message = "Name is required")
    private String name;

    @Email(message = "Invalid email format")
    private String email;

    @Phone(message = "Must be a valid 10-digit phone number")
    private String phone;

    @StrongPassword
    private String password;
}`
    },

    {
      id: 'springease-response-starter',
      name: 'springease-response-starter',
      title: 'Standard API Response & Exception Starter',
      version: '1.0.0',
      category: 'API',
      shortDescription: 'Standardized API response JSON envelope and global exception handling for Spring Boot REST controllers.',
      fullDescription: 'Guarantees that all Spring Boot REST controllers return a consistent JSON envelope ApiResponse<T>. Eliminates boilerplate ResponseEntity wrapping and unifies 400, 404, 500 error responses.',
      tags: ['REST API', 'GlobalExceptionHandler', 'ApiResponse', 'JSON Envelope'],
      mavenDependency: {
        groupId: 'com.springease',
        artifactId: 'springease-response-starter',
        version: '1.0.0'
      },
      gradleDependency: "implementation 'com.springease:springease-response-starter:1.0.0'",
      githubUrl: 'https://github.com/springease/springease-response-starter',
      lastUpdated: '2026-08-22',
      downloadCount: 18500,
      features: [
        'Generic ApiResponse<T> wrapper (success, message, data, status, timestamp)',
        'GlobalExceptionHandler handling MethodArgumentNotValidException & custom domain errors',
        'Automatic ResponseBodyAdvice for transparent wrapping',
        'Standard error response code definitions',
        'Clean API response builder DSL'
      ],
      keyClasses: [
        { name: 'ApiResponse<T>', type: 'Class', description: 'Standard JSON response wrapper container.' },
        { name: 'GlobalExceptionHandler', type: 'Class', description: 'ControllerAdvice intercepting all uncaught exceptions.' },
        { name: 'ResourceNotFoundException', type: 'Exception', description: 'Standard exception mapping automatically to HTTP 404.' },
        { name: 'ResponseBuilder', type: 'Class', description: 'Fluent builder helper for ApiResponse instances.' }
      ],
      usageExample: `package com.example.demo.controller;

import com.springease.response.ApiResponse;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    @GetMapping("/{id}")
    public ApiResponse<EmployeeDto> getEmployee(@PathVariable Long id) {
        EmployeeDto dto = employeeService.findById(id);
        return ApiResponse.success("Employee retrieved successfully", dto);
    }
}`
    },

    {
      id: 'springease-pdf-starter',
      name: 'springease-pdf-starter',
      title: 'PDF Document Generator Starter',
      version: '1.0.0',
      category: 'PDF',
      shortDescription: 'Reusable PDF generation utilities for reports, certificates, invoices, and receipts.',
      fullDescription: 'High-performance PDF generation starter for Spring Boot. Includes pre-designed templates for employee reports, commercial invoices, certificates, and receipts with custom headers and footers.',
      tags: ['PDF Generator', 'iText', 'OpenPDF', 'Invoices', 'Reports'],
      mavenDependency: {
        groupId: 'com.springease',
        artifactId: 'springease-pdf-starter',
        version: '1.0.0'
      },
      gradleDependency: "implementation 'com.springease:springease-pdf-starter:1.0.0'",
      githubUrl: 'https://github.com/springease/springease-pdf-starter',
      lastUpdated: '2026-08-15',
      downloadCount: 8200,
      features: [
        'Template-based PDF rendering engine',
        'Pre-built layout templates for Invoices, Certificates, and Reports',
        'Dynamic table generation with pagination headers',
        'Spring Boot StreamingResponseBody support for instant downloads',
        'Custom watermark and digital signature branding helpers'
      ],
      keyClasses: [
        { name: 'PdfGeneratorService', type: 'Service', description: 'Core service for rendering DTOs into byte[] or InputStream.' },
        { name: 'ReportTemplate', type: 'Interface', description: 'Interface for creating custom PDF document layouts.' },
        { name: 'InvoiceDocument', type: 'Class', description: 'Pre-built standard commercial invoice layout generator.' }
      ],
      usageExample: `package com.example.demo.service;

import com.springease.pdf.PdfGeneratorService;
import com.springease.pdf.model.InvoiceData;
import org.springframework.stereotype.Service;

@Service
public class ReportService {

    private final PdfGeneratorService pdfService;

    public byte[] generateInvoice(InvoiceData invoice) {
        return pdfService.renderInvoice(invoice);
    }
}`
    },

    {
      id: 'springease-excel-starter',
      name: 'springease-excel-starter',
      title: 'Excel Bulk Import & Validation Starter',
      version: '1.0.0',
      category: 'Excel',
      shortDescription: 'Excel import, row mapping, data validation, and error breakdown utilities.',
      fullDescription: 'Simplifies bulk data import from .xlsx spreadsheets. Handles cell data conversion, row-by-row validation against Java DTO constraints, and returns detailed error reports before database insertion.',
      tags: ['Excel Import', 'Apache POI', 'Batch Processing', 'Row Validation'],
      mavenDependency: {
        groupId: 'com.springease',
        artifactId: 'springease-excel-starter',
        version: '1.0.0'
      },
      gradleDependency: "implementation 'com.springease:springease-excel-starter:1.0.0'",
      githubUrl: 'https://github.com/springease/springease-excel-starter',
      lastUpdated: '2026-08-19',
      downloadCount: 11400,
      features: [
        'Annotation-based Excel column mapping (@ExcelColumn)',
        'Row-by-row validation breakdown (Valid vs. Invalid rows)',
        'MultipartFile stream parser with memory optimization',
        'Export invalid rows to error spreadsheet',
        'Integration with Spring Batch & JPA Repository saveAll()'
      ],
      keyClasses: [
        { name: 'ExcelImporter', type: 'Class', description: 'Main parser engine converting MultipartFile into validated DTO lists.' },
        { name: '@ExcelColumn', type: 'Annotation', description: 'Binds DTO fields to Excel column indexes or headers.' },
        { name: 'ExcelImportResult<T>', type: 'Class', description: 'Result container with totalRows, validRows, invalidRows, and row errors.' }
      ],
      usageExample: `package com.example.demo.service;

import com.springease.excel.ExcelImporter;
import com.springease.excel.ExcelImportResult;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.stereotype.Service;

@Service
public class EmployeeImportService {

    public ExcelImportResult<EmployeeDto> importEmployees(MultipartFile file) {
        return ExcelImporter.parse(file, EmployeeDto.class);
    }
}`
    }
  ];

  getModules(category?: ModuleCategory, searchQuery?: string): Observable<SpringEaseModule[]> {
    let result = [...this.modules];

    if (category && category !== 'All') {
      result = result.filter(m => m.category === category);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.title.toLowerCase().includes(q) ||
        m.shortDescription.toLowerCase().includes(q) ||
        m.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    return of(result);
  }

  getModuleById(id: string): Observable<SpringEaseModule | undefined> {
    const found = this.modules.find(m => m.id === id || m.name === id);
    return of(found);
  }
}
