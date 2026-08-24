# SpringEase – Angular Frontend Integration Contract

## Base Gateway URL
All Angular HTTP requests MUST target the API Gateway:
```
http://localhost:8080
```

---

## Public Catalog Endpoints (No JWT Required)

### 1. Fetch All Modules
- **Method**: `GET`
- **Path**: `/api/modules`
- **Response Format**:
```json
{
  "success": true,
  "message": "Modules retrieved successfully",
  "data": [
    {
      "artifactId": "springease-auth-starter",
      "displayName": "Authentication Starter",
      "description": "JWT authentication and BCrypt security utilities",
      "version": "1.0.0",
      "category": "Security",
      "groupId": "com.springease",
      "mavenDependency": "<dependency>...</dependency>"
    }
  ],
  "status": 200
}
```

### 2. Fetch Single Module Details
- **Method**: `GET`
- **Path**: `/api/modules/{artifactId}` (e.g. `/api/modules/springease-auth-starter`)

### 3. Search Modules
- **Method**: `GET`
- **Path**: `/api/modules/search?q={query}`

### 4. Filter by Category
- **Method**: `GET`
- **Path**: `/api/modules/category/{category}`

---

## File Operations Endpoints
- **Excel Import**: `POST /api/excel/import` (multipart/form-data `file`)
- **PDF Generation**: `POST /api/pdf/generate` (returns binary `application/pdf`)
