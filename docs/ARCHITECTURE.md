# System Architecture

> **Authoritative Source:** Extracted from [NIT_DELHI_PMS_DEVELOPMENT_PLAN.md](../NIT_DELHI_PMS_DEVELOPMENT_PLAN.md) (`§§4, 5, 6`).  
> Task `0.4` approved keeping all architecture definitions aligned with the master plan; Stage 2 will expand database tables into `docs/DATABASE_DESIGN.md` and endpoints into `docs/API_DOCUMENTATION.md`.

---

## 1. Key Architecture Concepts Explained Simply (`§5`)

| Concept | Plain-English Meaning | Role in NIT Delhi PMS |
| :--- | :--- | :--- |
| **Modular Monolith** | One unified Express backend organized internally into 12 separate feature folders rather than multiple servers. | Keeps development, debugging, testing, and deployment simple while maintaining clear feature boundaries (`backend/src/modules/`). |
| **Frontend–Backend Separation** | React in the browser never connects directly to PostgreSQL; it calls backend REST APIs over HTTPS. | Keeps database credentials, eligibility rules, and security checks safely on the server. |
| **Middleware Checkpoints** | Ordered functions that inspect every request before feature code runs. | Enforces login (`requireAuth`), CSRF (`requireCsrf`), permissions (`requirePermission`), and input validation (`validateRequest`) consistently. |
| **Layered Module Structure** | Splitting each module into `routes`, `schema`, `service`, `repository`, `serializer`, and `types`. | Separates HTTP routing, business logic, SQL queries, and sensitive-field filtering. |
| **DTO / Response Filtering** | Selecting only fields a specific caller role is allowed to see before returning JSON or exports. | Prevents confidential HR emails/phones or peer data from leaking to student responses. |
| **Private File Streaming** | Storing uploaded files outside public web folders and streaming them only through authorized endpoints. | Blocks direct URL guessing for bonafide certificates and grade cards. |
| **Database Transaction** | PostgreSQL guarantee that related writes either all succeed together or all roll back together. | Prevents saving an academic edit or confirmed import without its matching audit record. |

---

## 2. Approved Stack & Session Architecture (`§§4.1–4.4`)

- **Frontend (`CONFIRMED`):** React + Vite + Tailwind CSS + TypeScript (`frontend/`).
- **Backend (`CONFIRMED`):** Node.js (`v24.18.0` local baseline) + Express + TypeScript (`backend/`) as a **modular monolith**.
- **Database (`CONFIRMED`):** PostgreSQL (verified locally on **PostgreSQL 19.0** in Task `0.6`). **Prisma ORM** is `PROPOSED` pending Stage 2 migration/query verification against PostgreSQL 19.0 (`pg` + SQL migrations is the documented fallback).
- **Sessions & CSRF (`CONFIRMED` preference):** PostgreSQL-backed server-side sessions delivering an opaque session ID in an `HttpOnly` cookie (`Secure` over HTTPS, compatible `SameSite`), paired with session-bound CSRF tokens on state-changing requests (`§4.2`). Institutional SSO vs. email/password remains `PENDING CONFIRMATION` (`Q02`, `Q11`).
- **Stage-Specific Tooling (`PROPOSED`):** Zod, `express-session` PG adapter, Multer, ExcelJS/SheetJS, Nodemailer/email API, Vitest/React Testing Library/Supertest/Playwright (`§4.3`).

---

## 3. System Communication & Request Pipeline (`§5.1`)

```mermaid
flowchart LR
    Browser["React, Vite, TypeScript and Tailwind CSS"] -->|"HTTPS request with session cookie"| API
    subgraph PMS["One Express backend"]
        API["Protected API routes"] --> Guard["Session, permission and record checks"]
        Guard --> Feature["Feature modules"]
        Feature --> Notify["Notifications"]
    end
    Guard -->|"Session lookup"| DB[("PostgreSQL")]
    Feature -->|"Structured records and audit history"| DB
    Feature -->|"Authorized upload or retrieval"| Files["Private file storage"]
    Notify -->|"In-app notices and delivery history"| DB
    Notify -->|"Approved recipient and message"| Mail["Email service"]
```

### 8-Step Defense-in-Depth Request Flow (`PROPOSED` flow enforcing `CONFIRMED` rules)
1. **Browser (`frontend/src/services/`):** Sends HTTPS request with `HttpOnly` session cookie.
2. **Authentication (`requireAuth`):** Validates session ID against PostgreSQL; rejects missing/expired/revoked sessions (`401`).
3. **CSRF (`requireCsrf`):** Validates session-bound CSRF token on `POST`/`PUT`/`PATCH`/`DELETE` (`403` on mismatch).
4. **RBAC Permission (`requirePermission`):** Checks role permission grant (`403` if denied).
5. **Input Validation (`validateRequest`):** Validates payload, query params, and file metadata (`400` on invalid input).
6. **Module Service & Record Scope Check:** Verifies record ownership or assignment (e.g., own student profile/document; assigned company/drive).
7. **PostgreSQL Transaction / Private Storage:** Commits related state + `audit` rows atomically, or reads/writes private non-public storage.
8. **Audience-Safe Serializer (DTO):** Strips restricted fields (such as recruiter HR contacts) before returning JSON, notifications, or exports.

---

## 4. Folder Layout & Module Layering (`§5.2`)

- **Top-level layout (created in Task `0.5`):** `docs/`, `frontend/` (`public/`, `src/{pages,layouts,components,services,hooks,types}`), and `backend/` (`src/{config,middleware,utils,modules/<12 modules>}`, `tests/`).
- **Deferred folders (not created yet):** `backend/prisma/` (Stage 2, after migration tooling confirmation) and git-ignored `backend/storage/` (Stage 4+, private development uploads outside public web assets).
- **Standard internal files per backend module (`PROPOSED`):** `<module>.routes.ts`, `<module>.schema.ts`, `<module>.service.ts`, `<module>.repository.ts`, `<module>.serializer.ts`, `<module>.types.ts`.

---

## 5. Module Ownership & Interaction Rules (`§5.3`)

| Module | Owns | Key Handoff |
| :--- | :--- | :--- |
| `auth` | Login integration, session creation, lookup & revocation | Resolves caller identity via `users`. |
| `users` | Accounts, roles, permissions & scope assignments | Supplies grants for route & record checks. |
| `students` | Season submissions, multi-semester `academic_records`, document links & audited corrections | Supplies original/corrected academic data to `verification` and `eligibility`. |
| `verification` | Certificate inspection, discrepancy flags, Senior verify & Faculty override | Associates decisions with reviewed academic claims; informs `eligibility`. |
| `companies` | Companies, recruiter links, approval state & HR contact isolation | Supplies student-safe company info to `drives`; restricts HR contacts. |
| `drives` | Job details, compensation units, criteria, deadlines, publication & round plan | Supplies criteria to `eligibility` and round plans to `recruitment`. |
| `eligibility` | Per-drive criteria evaluation & configurable institute policy checks | Returns explainable decision (`ELIGIBLE`, `INELIGIBLE`, `PENDING_VERIFICATION`, policy block). |
| `applications` | Submissions, policy withdrawals, duplicate guard & applicant export | Rechecks eligibility & deadlines; passes applicants to `recruitment`. |
| `recruitment` | Round progression, Excel column mapping/preview, confirmed results, stage history & offers | Updates drive-scoped outcomes; feeds `notifications` and `analytics`. |
| `notifications` | In-app notices, sanitized templates, email dispatch & delivery logs | Runs post-commit; never exposes confidential HR contacts. |
| `analytics` | Unique vs. offer counts, separated stipend/CTC stats & reports | Reads committed outcomes under approved definitions (`Q30`). |
| `audit` | Append-only history of sensitive edits, overrides & access changes | Commits inside the same transaction as sensitive changes. |

**Interaction Rules (`PROPOSED`):** Only the owning module writes to its tables; domain dependencies flow in one direction (`companies` -> `drives` -> `eligibility` -> `applications` -> `recruitment` -> `analytics`); `audit` commits transactionally while `notifications` dispatches post-commit.

---

## 6. Critical Workflow Traces & Conceptual Data Pointer (`§§5.4–5.6, 6`)

- **Workflow Trace 1 — Onboarding, Verification & Correction:** Student submits `20` fields + private bonafide -> profile locks read-only -> authorized reviewer inspects private certificate for CGPA and active backlog status -> discrepancies flagged or verified -> authorized corrections preserve originals in the same transaction as audit history -> Faculty overrides require a recorded reason.
- **Workflow Trace 2 — Drive, Eligibility & Applications:** T&P records company/drive (from emailed JD or approved recruiter proposal) -> eligibility reads verified data and explains reasons -> backend enforces one application per student per drive and deadline/policy checks.
- **Workflow Trace 3 — Recruiter-Offline Result Sheet & Reporting:** T&P exports applicants, receives emailed recruiter Excel sheet, maps columns, matches roll numbers strictly within that drive, previews duplicates/unmatched rows, confirms commit -> sanitized notices sent -> analytics separates unique placed students from total offers and stipends from CTC.
- **Data Planning & Dependencies:** Conceptual entities (normalized multi-semester `academic_records`, `student_documents`, `recruitment_rounds`, `final_selections`, `audit_logs`, etc.) are outlined in [master plan §6](../NIT_DELHI_PMS_DEVELOPMENT_PLAN.md#6-database-planning-high-level-design) for Stage 2 schema design. Open-question architectural dependencies (`Q02`–`Q33`) are mapped in [master plan §5.6](../NIT_DELHI_PMS_DEVELOPMENT_PLAN.md#56-dependencies-on-open-decisions).
