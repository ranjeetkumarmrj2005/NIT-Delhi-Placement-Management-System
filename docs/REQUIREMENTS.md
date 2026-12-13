# Requirements & Decision Classification

> **Authoritative Source:** Extracted from [NIT_DELHI_PMS_DEVELOPMENT_PLAN.md](../NIT_DELHI_PMS_DEVELOPMENT_PLAN.md) (`§§1.3–1.5, 10, 11, 13`).  
> Never convert `PROPOSED` or `PENDING CONFIRMATION` items into `CONFIRMED` requirements without explicit project-owner approval (`AGENTS.md` Rule 5).

---

## 1. Classification Definitions

- **CONFIRMED:** Explicitly specified or approved by the project owner.
- **PROPOSED:** Technical recommendations or candidate tools awaiting stage-level evaluation and approval.
- **PENDING CONFIRMATION:** Unresolved questions (`Q02`–`Q33` in master plan `§13`) awaiting decisions from the project owner, NIT Delhi T&P Cell, Faculty Coordinator, or Institutional IT.

---

## 2. `CONFIRMED` — Student Registration & Academic Verification (`§1.4`)

### Approved 20 Registration Fields (Plus Bonafide Certificate Upload)
1. Email Address (institutional email)
2. Personal Email ID
3. Full Name
4. Roll Number
5. Branch
6. Date of Birth
7. Gender
8. CGPA (up to 4th Semester for the current registration format; database must support later semester updates)
9. Contact Number
10. Nationality
11. Permanent Address
12. 10th Passing Year
13. 10th Percentage/CGPA
14. 10th Board
15. 12th Passing Year
16. 12th Percentage/CGPA
17. 12th Board
18. Resume Link
19. Any Active Backlog? (yes/no)
20. Is PwD?
- **Required Attachment:** Private Bonafide Certificate upload.

### Submission, Verification & Correction Rules (`CONFIRMED`)
- **Read-Only Lock:** Submitting the completed form locks the entire student profile against direct student edits.
- **Private Evidence:** The bonafide certificate remains private; the backend checks permission for that specific document before serving it.
- **Manual Verification Scope:** An authorized T&P reviewer manually compares **submitted CGPA** and **active backlog status** against the bonafide certificate (personal details are outside this check; OCR requires separate future approval).
- **Discrepancies & Audited Corrections:** Matching claims proceed through the verification workflow; discrepancies are flagged. Every correction preserves original values and records the field, old/new values, actor, timestamp, and reason. Corrected academic values require verification before final eligibility use.
- **Pending Eligibility State:** While required evidence is unverified or a discrepancy remains unresolved, eligibility stays `pending verification`.

*(Note: Collecting gender and PwD status in registration grants no authority to use either field as an eligibility criterion — see `Q25`.)*

---

## 3. `CONFIRMED` — Lifecycle, Privacy & Delivery Requirements (`§1.5`)

- **Six Roles:** Student, T&P Coordinator, Senior T&P Coordinator, Faculty Coordinator / T&P Officer, Recruiter / HR, Super Admin (see [USER_ROLES_AND_PERMISSIONS.md](USER_ROLES_AND_PERMISSIONS.md)).
- **Hybrid Company & Drive Operations:** Support multiple recruiters and multiple drives/roles per company; T&P must be able to onboard companies, publish drives, manage rounds, and record final offers completely via email/spreadsheets with zero recruiter login.
- **Confidential Recruiter Contacts:** Recruiter HR names, direct emails, and phone numbers must be excluded from all student-facing APIs, announcements, notifications, and exports.
- **Automatic Explainable Eligibility:** Evaluate verified academic data against per-drive criteria and confirmed institute policies; explain ineligibility reasons; recalculate when criteria change.
- **Applications:** Enforce eligibility, deadlines, and `one application per student per drive` on the backend; track submission, policy-controlled withdrawal, and history; export approved applicant lists.
- **Configurable Rounds & Safe Bulk Imports:** Support drive-specific rounds (shortlist, OA, interviews, final); separate round outcomes from overall application status; map spreadsheet columns, match roll numbers within the selected drive, flag duplicate/unmatched rows, and require **Preview & Confirm** before writing.
- **Notifications:** Support in-app notifications and email delivery history for key lifecycle events; WhatsApp automation is **excluded from V1**.
- **Analytics:** Report by season, branch, company, and role; strictly separate **unique students placed** from **total offers**, and **monthly internship stipends** from **annual full-time CTC**.
- **Architecture & Development Constraints:** Modular monolith backend, backend-enforced authorization, audit history, synthetic data only during development, zero secrets in Git, no unauthorized institutional branding, and strict Stage `0`–`12` sequential execution.

---

## 4. `CONFIRMED` — Security & Testing Baselines (`§§10–11`)

- **Security (`§10`):** Backend RBAC + resource ownership checks on every endpoint; private non-public storage for certificates; HR contact stripping; secure password hashing (if password login is confirmed) and PostgreSQL-backed sessions with CSRF; input validation and parameterized queries; immutable audit logs and soft deletes; institutional privacy/legal review before real data onboarding.
- **Testing (`§11`):** Mandatory unit, integration/API, authorization/isolation, bulk-Excel edge-case, and E2E tests using synthetic data before closing implementation tasks.

---

## 5. `PROPOSED` — Implementation Choices (`§§1.5, 4.1, 4.3`)

*(Awaiting stage-level review/selection; do not treat as finalized yet.)*
- **Database Tooling:** Prisma ORM (`§4.1` — pending Stage 2 migration/query verification against local PostgreSQL `19.0`; `pg` + SQL migrations is the documented fallback).
- **Stage-Specific Libraries (`§4.3`):** Zod (validation), `express-session` with PostgreSQL store (and Argon2id if password auth is approved), Multer + private local dev storage, ExcelJS (or SheetJS), Nodemailer/email API, Vitest / React Testing Library / Supertest / Playwright.
- **Architecture Details (`§5`):** Internal module file layering (`routes`, `schema`, `service`, `repository`, `serializer`, `types`), eligibility result cache table, and an in-portal student correction request workflow (`§1.4`).

---

## 6. `PENDING CONFIRMATION` — Decision Register Summary (`§13`)

`Q01` (core stack, `§4.1`) and `Q33` (Tasks `8.3`–`8.5` alignment, Task `0.10`) are **CONFIRMED**. All remaining **31 questions (`Q02`–`Q32`)** remain `PENDING CONFIRMATION` in [NIT_DELHI_PMS_DEVELOPMENT_PLAN.md §13](../NIT_DELHI_PMS_DEVELOPMENT_PLAN.md#13-pending-decisions-prioritized-for-your-input--tp-confirmation):

| Priority Group | Question IDs | Summary of Unresolved Decisions & Decision-Makers |
| :--- | :--- | :--- |
| **P1 — Design, Identity & Permissions** (`11` open) | `Q02, Q03, Q05, Q08, Q11, Q12, Q13, Q14, Q15, Q16, Q17` | Login method & account provisioning (IT); external recruiter rollout timing (T&P); student correction channel (T&P); season identity & retention (T&P / IT); faculty approval triggers & conditional staff/HR-contact/student-data permissions (Faculty Coord / T&P). |
| **P2 — Registration, Eligibility & Recruitment** (`17` open) | `Q04, Q06, Q07, Q18, Q19, Q20, Q21, Q22, Q23, Q24, Q25, Q26, Q27, Q28, Q29, Q30, Q31` | Field validation, Class 10/12 scales, graduation year source, later semester updates & numeric backlog source (T&P); certificate rules & re-verification impact (T&P / Faculty); recruiter field-sharing scope, drive identity, withdrawal & round transition rules, offer/tier policies, CGPA precision, Excel templates/mixed-import handling, placement counting definitions (T&P); sensitive-attribute rules (Faculty); capacity targets (IT). |
| **P3 — Communication, Operations & Launch** (`3` open) | `Q09, Q10, Q32` | Official mail sender/service (IT); production hosting, budget & storage location (IT); privacy readiness, branding & pilot launch approvals (Owner). |

### Recorded Draft Discrepancies (`§1.5`)
Master plan `§1.5` notes minor internal wording differences in the initial plan draft that are resolved by the owner-approved classifications: `§2.2` heading ("20-step") vs. 14 enumerated steps; `§1.3` vs. `§4.1`/Stage 9 on email timing; `§3.3` vs. Task `4.8` on post-submission coordinator editing; `§2.2` vs. policy-dependent faculty sign-off triggers (`Q05`); `§1.2` vs. confirmed strict HR confidentiality (`Q15`); `§7` vs. `§14` alignment on `8.3`–`8.5` (resolved under `Q33` in Task `0.10`); and sequential task gating overriding `§15` task-bundling suggestions.
