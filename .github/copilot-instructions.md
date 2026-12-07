# GitHub Copilot Instructions — PCMS Frontend (`pcms-frontend`)

## 1. Project & Stack Context
You are assisting with the frontend web application for the **Patient Care Monitoring System (PCMS)** designed for small hospitals and clinics (inpatient focus in MVP).
- **Framework & Language:** React 19, TypeScript
- **Build Tool & Bundler:** Vite
- **Routing:** React Router (`react-router-dom`)
- **HTTP Client:** Axios (REST APIs over JSON)
- **Styling / UI:** Bootstrap 5, CSS
- **Backend API Base Prefix:** `/api/v1` (e.g., `http://localhost:8080/api/v1`)
- **Roles:** `ADMIN`, `DOCTOR`, `NURSE`

## 2. Source Folder Structure (`src/`)
Organize frontend code cleanly under `src/`:
- `pages/` — Route-level pages (Login, Dashboard, Patients, Patient Details / Admissions, Vital Signs, Alerts & Monitoring Rules, Care Notes & Tasks, Admin Users / Audit Logs)
- `components/` — Reusable UI components (forms, data tables, vital trend charts, status badges, modals/cards)
- `layouts/` — Shared page layouts (navigation bar, sidebar, role-aware navigation menus, authenticated shell)
- `services/` — Central Axios client (`api.ts`) and domain service modules (`authService.ts`, `patientService.ts`, `vitalService.ts`, `careService.ts`, etc.)
- `types/` — TypeScript interfaces, union/enum types, request/response DTOs, and domain models
- `assets/` — Static images, icons, and assets

## 3. Domain & Feature Expectations (PCMS MVP)
- **Authentication & Role Awareness:** Support staff login/logout (`ADMIN`, `DOCTOR`, `NURSE`), attach JWT Bearer tokens via Axios interceptors, handle `401` unauthorized / `403` forbidden responses gracefully, and guard routes/menus by role. Remember backend authorization is the authoritative enforcement layer.
- **Patients & Inpatient Admissions:** Support patient registration, unique patient ID display, search/filtering, profile viewing/updating, inpatient admission status (`ADMITTED` / `DISCHARGED`), and staff assignment visibility (`DOCTOR` assigns `DOCTOR` or `NURSE`). Note that inpatient admissions are the MVP scope (no outpatient visit flow).
- **Vital Signs & Trends:** Support manual entry and correction of vital signs (`HEART_RATE`, `TEMPERATURE`, `BLOOD_PRESSURE` `{ systolic, diastolic }`, `OXYGEN_SATURATION`, `RESPIRATORY_RATE`; status `VALID` / `VOIDED`), display latest measurements, historical tables/charts, and date-range filtering.
- **Monitoring Rules & Alerts:** Support viewing/acknowledging alerts (`UNREVIEWED` / `ACKNOWLEDGED`) with their recorded alert threshold/severity snapshots, and `ADMIN` rule configuration (`GREATER_THAN`, `GREATER_THAN_OR_EQUAL`, `LESS_THAN`, `LESS_THAN_OR_EQUAL`; severity `LOW`, `MEDIUM`, `HIGH`; status `ACTIVE`, `INACTIVE`).
- **Care Notes & Care Tasks:** Support `CLINICAL` and `NURSING` care notes, doctor-created care tasks (`PENDING`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`), and status updates by assigned staff.

## 4. Security, API & UI Guidelines
- Never store secret backend credentials, database URIs, or JWT signing secrets in frontend code or environment variables. Use public frontend env vars (such as `VITE_API_BASE_URL` defaulting to `http://localhost:8080/api/v1`) where needed.
- Validate user inputs on forms and display clear, helpful error/validation messages from API responses.
- Keep UI responsive across desktop, tablet, and mobile viewports using Bootstrap 5 with clear labels and accessible contrast.

## 5. Coding & Git Workflow Standards
- Keep changes tightly scoped to the requested feature or file; avoid unrelated edits or unrequested refactors.
- Use explicit TypeScript types (`any` should be avoided unless strictly necessary), clean component props, and small cohesive functions.
- Develop on feature branches created from `develop` (`feature/<name>`), open Pull Requests targeting `develop`, and keep `main` for stable releases.
- Run `npm run build` (`tsc -b && vite build`) and `npm run lint` to verify TypeScript types, bundling, and lint rules after changes.
```