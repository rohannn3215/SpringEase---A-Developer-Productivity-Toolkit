package com.springease.catalog.config;

import com.springease.catalog.entity.ToolkitModule;
import com.springease.catalog.repository.ToolkitModuleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final ToolkitModuleRepository repository;

    public DataLoader(ToolkitModuleRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() == 0) {
            // 1. Auth Starter
            ToolkitModule auth = new ToolkitModule();
            auth.setArtifactId("springease-auth-starter");
            auth.setDisplayName("Authentication Starter");
            auth.setCategory("Security");
            auth.setGroupId("com.springease");
            auth.setVersion("1.0.0");
            auth.setDescription("JWT authentication and BCrypt security utilities for Spring Boot applications.");
            auth.setLongDescription("Provides stateless JWT token generation, verification, Spring Security auto-configuration, and password encoder utilities.");
            auth.setMavenDependency("<dependency>\n    <groupId>com.springease</groupId>\n    <artifactId>springease-auth-starter</artifactId>\n    <version>1.0.0</version>\n</dependency>");
            auth.setRepositoryUrl("https://github.com/springease/springease-auth-starter");
            auth.setDocumentationUrl("http://localhost:4200/modules/springease-auth-starter");
            auth.setStatus("RELEASE");
            repository.save(auth);

            // 2. Validation Starter
            ToolkitModule validation = new ToolkitModule();
            validation.setArtifactId("springease-validation-starter");
            validation.setDisplayName("Validation Starter");
            validation.setCategory("Validation");
            validation.setGroupId("com.springease");
            validation.setVersion("1.0.0");
            validation.setDescription("Reusable validation annotations and validation utilities.");
            validation.setLongDescription("Extends Jakarta Validation with @StrongPassword, @Phone, and @FieldMatch custom annotations.");
            validation.setMavenDependency("<dependency>\n    <groupId>com.springease</groupId>\n    <artifactId>springease-validation-starter</artifactId>\n    <version>1.0.0</version>\n</dependency>");
            validation.setRepositoryUrl("https://github.com/springease/springease-validation-starter");
            validation.setDocumentationUrl("http://localhost:4200/modules/springease-validation-starter");
            validation.setStatus("RELEASE");
            repository.save(validation);

            // 3. Response Starter
            ToolkitModule response = new ToolkitModule();
            response.setArtifactId("springease-response-starter");
            response.setDisplayName("API Response Starter");
            response.setCategory("API");
            response.setGroupId("com.springease");
            response.setVersion("1.0.0");
            response.setDescription("Standardized API response and error handling for Spring Boot applications.");
            response.setLongDescription("Standardizes all REST endpoint JSON responses using generic ApiResponse<T> containers and GlobalExceptionHandler.");
            response.setMavenDependency("<dependency>\n    <groupId>com.springease</groupId>\n    <artifactId>springease-response-starter</artifactId>\n    <version>1.0.0</version>\n</dependency>");
            response.setRepositoryUrl("https://github.com/springease/springease-response-starter");
            response.setDocumentationUrl("http://localhost:4200/modules/springease-response-starter");
            response.setStatus("RELEASE");
            repository.save(response);

            // 4. PDF Starter
            ToolkitModule pdf = new ToolkitModule();
            pdf.setArtifactId("springease-pdf-starter");
            pdf.setDisplayName("PDF Generator Starter");
            pdf.setCategory("PDF");
            pdf.setGroupId("com.springease");
            pdf.setVersion("1.0.0");
            pdf.setDescription("Reusable PDF generation utilities for reports, invoices, certificates and receipts.");
            pdf.setLongDescription("High-performance PDF generation engine powered by OpenPDF for rendering dynamic invoices and reports.");
            pdf.setMavenDependency("<dependency>\n    <groupId>com.springease</groupId>\n    <artifactId>springease-pdf-starter</artifactId>\n    <version>1.0.0</version>\n</dependency>");
            pdf.setRepositoryUrl("https://github.com/springease/springease-pdf-starter");
            pdf.setDocumentationUrl("http://localhost:4200/modules/springease-pdf-starter");
            pdf.setStatus("RELEASE");
            repository.save(pdf);

            // 5. Excel Starter
            ToolkitModule excel = new ToolkitModule();
            excel.setArtifactId("springease-excel-starter");
            excel.setDisplayName("Excel Import Starter");
            excel.setCategory("Excel");
            excel.setGroupId("com.springease");
            excel.setVersion("1.0.0");
            excel.setDescription("Reusable Excel import, row mapping and validation utilities.");
            excel.setLongDescription("Streamlines bulk spreadsheet ingestion with row-by-row validation breakdowns and error reporting.");
            excel.setMavenDependency("<dependency>\n    <groupId>com.springease</groupId>\n    <artifactId>springease-excel-starter</artifactId>\n    <version>1.0.0</version>\n</dependency>");
            excel.setRepositoryUrl("https://github.com/springease/springease-excel-starter");
            excel.setDocumentationUrl("http://localhost:4200/modules/springease-excel-starter");
            excel.setStatus("RELEASE");
            repository.save(excel);
        }
    }
}
