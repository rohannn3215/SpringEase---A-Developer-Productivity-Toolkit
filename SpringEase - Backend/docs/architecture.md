# SpringEase – Architecture & Microservices Specification

## 1. System Overview

SpringEase is an open-source developer productivity toolkit for Spring Boot. It consists of:
- **5 Reusable Spring Boot Starters**: Independent Maven libraries consumed by Java applications.
- **5 Microservices**: Spring Cloud architecture handling catalog, file operations, demo consumer, API gateway, and Eureka discovery.

---

## 2. Microservice Request Flow

```
Angular Frontend (http://localhost:4200)
       |
       | REST HTTP / JSON Envelope (ApiResponse<T>)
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
Catalog DB                File Processing         Demo DB
(springease_catalog)                              (springease_demo)
```

---

## 3. Microservice Responsibilities

| Service | Port | Database | Primary Purpose |
| :--- | :--- | :--- | :--- |
| **Eureka Registry** | `8761` | N/A | Service Discovery |
| **API Gateway** | `8080` | N/A | Entry Point, Route Load Balancing & CORS |
| **Catalog Service** | `8081` | `springease_catalog` | Public Toolkit Catalog APIs (`/api/modules/**`) |
| **File Service** | `8082` | N/A | Excel import parsing & PDF generation |
| **Toolkit Demo Service** | `8083` | `springease_demo` | Demonstration consumer app showing starter usage |

---

## 4. Security & Access Model

- **Public Catalog APIs**: 100% unauthenticated access (`GET /api/modules`, `GET /api/modules/{id}`, etc.). No login required.
- **Demo Security**: `springease-auth-starter` provides JWT token issuance for the demo service (`POST /api/demo/auth/login`).
