# SpringEase – Complete Microservices Backend

This directory (`SpringEase - Backend`) contains the complete, multi-module Spring Boot / Spring Cloud microservices architecture and reusable starter libraries for **SpringEase**.

---

## 🏗️ Architecture Overview

The backend consists of **5 Reusable Starters** and **5 Microservices**:

### Reusable Starter Libraries (Maven JARs)
1. `springease-response-starter`: Generic `ApiResponse<T>` envelope and `GlobalExceptionHandler`.
2. `springease-auth-starter`: JWT token generation, parsing, validation, and security utilities.
3. `springease-validation-starter`: Reusable annotations (`@StrongPassword`, `@Phone`, `@FieldMatch`).
4. `springease-pdf-starter`: OpenPDF-powered report, invoice, and certificate renderer.
5. `springease-excel-starter`: Apache POI `.xlsx` spreadsheet stream parser and row error validator.

### Microservices
1. **`service-registry`** (Port `8761`): Eureka Service Discovery Server.
2. **`api-gateway`** (Port `8080`): Spring Cloud Gateway routing requests and handling CORS for `http://localhost:4200`.
3. **`catalog-service`** (Port `8081`): Public toolkit catalog microservice (`GET /api/modules`).
4. **`file-service`** (Port `8082`): Excel import and PDF document generation service.
5. **`toolkit-demo-service`** (Port `8083`): Consumer demonstration service showing how starters are used in a Spring Boot application.

---

## 🛠️ Build & Installation Instructions

### 1. Build All Modules & Install Starters to Local Maven Repo
Using Apache Maven:
```bash
mvn clean install
```

This compiles all 5 starter JARs and installs them into your local `.m2` repository, then compiles all 5 microservices.

---

## 🚀 Running the Microservices

Run the services in the following order:

1. **Service Registry (Eureka)**:
   ```bash
   cd service-registry
   mvn spring-boot:run
   ```
   *(Dashboard: `http://localhost:8761`)*

2. **Catalog Service**:
   ```bash
   cd catalog-service
   mvn spring-boot:run
   ```

3. **File Service**:
   ```bash
   cd file-service
   mvn spring-boot:run
   ```

4. **Toolkit Demo Service**:
   ```bash
   cd toolkit-demo-service
   mvn spring-boot:run
   ```

5. **API Gateway**:
   ```bash
   cd api-gateway
   mvn spring-boot:run
   ```

---

## 🌐 Verifying the Gateway Endpoint

Once the services are running, verify the public catalog endpoint via the Gateway:

```bash
curl http://localhost:8080/api/modules
```

This returns all 5 SpringEase modules wrapped in `ApiResponse<List<ToolkitModuleResponse>>`.

---

## 🐳 Docker Deployment

To launch all services alongside MySQL containers:
```bash
docker-compose up -d
```
