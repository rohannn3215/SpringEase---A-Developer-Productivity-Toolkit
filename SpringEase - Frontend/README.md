# SpringEase – Developer Productivity Toolkit for Spring Boot

**SpringEase** is a clean, open-source developer toolkit and Spring Boot starter catalog built with **Angular 19**. It provides a public, developer-oriented documentation portal for browsing, copying Maven dependencies, and exploring 5 core Spring Boot starters.

---

## 🌐 Public Navigation Routes

- `/` – **Home**: Hero section, module highlights, value propositions.
- `/browse` – **Browse Toolkit**: Filterable & searchable catalog of all 5 starters.
- `/modules/:moduleName` – **Module Details**: Maven/Gradle dependency snippets, copy buttons, feature lists, code usage examples, and class reference tables.
- `/docs` – **Documentation**: Step-by-step developer guides, installation, usage patterns, and FAQ.
- `/about` – **About SpringEase**: Open-source philosophy, design goals, and MIT licensing.

---

## 📦 Featured SpringEase Starters

1. **`springease-auth-starter`** (Security)
   - JWT authentication, SecurityFilterChain auto-configuration, BCrypt utilities.
2. **`springease-validation-starter`** (Validation)
   - Enterprise validation annotations (`@StrongPassword`, `@Phone`, `@FieldMatch`) and DTO error mappers.
3. **`springease-response-starter`** (API)
   - Standardized `ApiResponse<T>` envelope wrapper and `GlobalExceptionHandler`.
4. **`springease-pdf-starter`** (PDF)
   - Dynamic document generation engine for Reports, Invoices, Certificates, and Receipts.
5. **`springease-excel-starter`** (Excel)
   - Bulk `.xlsx` import parser, row-by-row validation breakdown, and batch ingestion helpers.

---

## 🚀 Installation & Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Run development server
ng serve
```

Navigate to `http://localhost:4200/` in your browser.
