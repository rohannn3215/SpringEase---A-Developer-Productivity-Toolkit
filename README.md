# SpringEase – Developer Productivity Toolkit for Spring Boot

**SpringEase** is an open-source developer productivity toolkit and Spring Boot starter catalog. It provides reusable, auto-configured Spring Boot starter modules for common enterprise microservice capabilities—such as authentication, DTO validation, standardized REST responses, PDF document generation, and Excel bulk processing.

This repository contains both the **Frontend Developer Portal** and the **Microservices Backend**.

---

## 🏗️ Architecture Overview

```
Angular Frontend (http://localhost:4200)
       |
       | REST HTTP / Standard JSON Envelope (ApiResponse<T>)
       v
API Gateway (http://localhost:8080)
       |
       +-----------------------+-----------------------+
       |                       |                       |
       v                       v                       v
Catalog Service           File Service           Toolkit Demo Service
(Port 8081)               (Port 8082)            (Port 8083)
       |                       |                       |
       v                       v                       v
Catalog DB                File Engine             Demo DB
(springease_catalog)                              (springease_demo)


                 Eureka Service Registry (Port 8761)
```

- **Public Access**: The SpringEase catalog website (`/`, `/browse`, `/modules/:moduleName`, `/docs`, `/about`) is 100% public and free to browse without any user login or registration requirement.
- **Demonstration Consumer App**: Authentication and JWT functionality exist inside the `toolkit-demo-service` consumer application to demonstrate how developers can integrate `springease-auth-starter` in their own Spring Boot projects.

---

## 📁 Repository Structure

```
SpringEase/
├── SpringEase - Frontend/              # Angular 19 Public Developer Catalog Portal
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/                  # Models & services
│   │   │   ├── layout/                # Top navigation header & open-source footer
│   │   │   ├── shared/                # Code block & dependency snippet components
│   │   │   └── features/              # Home, Browse, Module Detail, Docs, About pages
│   │   └── styles.css                 # Inter + JetBrains Mono design system
│   ├── angular.json
│   ├── package.json
│   └── README.md
│
├── SpringEase - Backend/               # Java 21 / Spring Cloud Microservices Architecture
│   ├── pom.xml                         # Root parent POM managing all starters & services
│   │
│   ├── springease-response-starter/    # Generic ApiResponse<T> & GlobalExceptionHandler
│   ├── springease-auth-starter/        # JWT token provider & Spring Security auto-config
│   ├── springease-validation-starter/  # Custom annotations (@StrongPassword, @Phone, @FieldMatch)
│   ├── springease-pdf-starter/         # OpenPDF dynamic document engine
│   ├── springease-excel-starter/       # Apache POI XLSX row-by-row parser & validator
│   │
│   ├── service-registry/               # Eureka Service Discovery Server (Port 8761)
│   ├── api-gateway/                    # Spring Cloud Gateway (Port 8080)
│   ├── catalog-service/                # Public Catalog Microservice (Port 8081)
│   ├── file-service/                   # Excel Import & PDF Generation Service (Port 8082)
│   ├── toolkit-demo-service/           # Consumer Demo Application (Port 8083)
│   │
│   ├── docs/                           # Architecture, API docs, & Postman collection
│   ├── docker-compose.yml
│   ├── .env.example
│   └── README.md
│
├── .gitignore
└── README.md
```

---

## 📦 Reusable SpringEase Starters

| Starter Module | Description | Primary Classes / Annotations |
| :--- | :--- | :--- |
| `springease-auth-starter` | JWT authentication & BCrypt security utilities | `JwtTokenProvider`, `JwtAuthenticationFilter`, `SecurityAutoConfiguration` |
| `springease-validation-starter` | Reusable DTO constraints and custom annotations | `@StrongPassword`, `@Phone`, `@FieldMatch` |
| `springease-response-starter` | Standardized REST response envelopes & global error handling | `ApiResponse<T>`, `GlobalExceptionHandler`, `ResourceNotFoundException` |
| `springease-pdf-starter` | PDF document generation for reports, invoices, & certificates | `PdfGeneratorService`, `PdfRequest` |
| `springease-excel-starter` | Bulk XLSX spreadsheet ingestion, mapping, & row error validation | `ExcelImporterService`, `ExcelImportResult`, `ExcelImportRow` |

---

## 🔌 Service Ports & Gateway Mapping

| Component | Port | Description |
| :--- | :--- | :--- |
| **Angular Frontend** | `4200` | Developer Catalog Portal |
| **API Gateway** | `8080` | Single entry point forwarding requests to microservices |
| **Eureka Service Registry** | `8761` | Service discovery dashboard (`http://localhost:8761`) |
| **Catalog Service** | `8081` | Public starter catalog database service (`springease_catalog`) |
| **File Service** | `8082` | Excel parsing & PDF binary stream generator |
| **Toolkit Demo Service** | `8083` | Consumer application demonstrating starter usage (`springease_demo`) |

---

## 🚀 Quick Start Guide

### Prerequisites
- **Java**: JDK 21 LTS
- **Node.js**: v18+ & npm
- **Maven**: 3.9+ (or included `./mvnw` script)

### 1. Build and Run Backend Microservices

```bash
cd "SpringEase - Backend"

# Build all 5 starters and install into local Maven repo (.m2)
mvn clean install

# Start Service Registry (Port 8761)
cd service-registry
mvn spring-boot:run

# Start Catalog Service (Port 8081)
cd ../catalog-service
mvn spring-boot:run

# Start API Gateway (Port 8080)
cd ../api-gateway
mvn spring-boot:run
```

### 2. Run Angular Frontend Portal

```bash
cd "SpringEase - Frontend"

# Install dependencies
npm install

# Start local dev server
npm start
```
Open **[http://localhost:4200/](http://localhost:4200/)** in your browser.

---

## 🌐 Public REST API Endpoints (Gateway on `8080`)

All public catalog endpoints work without requiring a JWT:

- `GET /api/modules` – List all 5 SpringEase starters.
- `GET /api/modules/{artifactId}` – Get starter module details & Maven dependency.
- `GET /api/modules/search?q={query}` – Search starters by name, tag, or category.
- `GET /api/modules/category/{category}` – Filter modules by category.
- `GET /api/modules/categories` – List distinct categories.
- `POST /api/excel/import` – Import and validate `.xlsx` file.
- `POST /api/pdf/generate` – Render downloadable PDF document.

---

## 📄 License & Philosophy

SpringEase is open-source software released under the **MIT License**. Free to copy, modify, and integrate into commercially built or open-source Spring Boot microservices.
