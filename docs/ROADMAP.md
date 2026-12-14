# Development Roadmap (Stages 0–12)

> **Authoritative Source:** Extracted from [NIT_DELHI_PMS_DEVELOPMENT_PLAN.md](../NIT_DELHI_PMS_DEVELOPMENT_PLAN.md) (`§§7, 8, 14`).  
> **Live Task Checklist & Closure History:** Always check [§14 Master Progress Tracking Checklist](../NIT_DELHI_PMS_DEVELOPMENT_PLAN.md#14-master-progress-tracking-checklist) and [DEVELOPMENT_LOG.md](../DEVELOPMENT_LOG.md) for current task statuses.

---

## 1. One-Task-at-a-Time Development Method (`§8`, `AGENTS.md`)

1. Work strictly in stage order (`Stage 0` through `Stage 12`), **one approved numbered task at a time**.
2. Before editing files, inspect existing files and `git status` / `git diff`, explain the plan and concepts in beginner-friendly language, and obtain owner approval.
3. Implement only the approved task scope, run tests/validation checks, update documentation, and wait for explicit owner approval before marking the task `COMPLETED` or starting the next task.
4. Inspect `git diff` before every commit and never push to GitHub without separate explicit owner approval.

---

## 2. Current Stage 0 Status Snapshot

- **Stage 0 Status:** **Completed** (`0.1`–`0.10`: Requirements, Open Questions, Tech Stack, Architecture, Folder Skeleton, Local Environment `Node v24.18.0` & `PostgreSQL 19.0`, Git & Public GitHub, `AGENTS.md` 17 Rules, Baseline Docs, Roadmap Sign-Off).
- **Stage 1 Progress:** Tasks `1.1` (`docs/UI_WIREFRAMES.md`), `1.2` (Design tokens & foundational primitives in `frontend/`), `1.3` (`AppLayout` shell and isolated `DesignSystemShowcase`), `1.4` (Centralized 6-role navigation, `SidebarNav`, dev-only `RolePreviewSwitcher`, and production `SignedOutWorkspace`), `1.5` (`AuthLayout`, `LoginPage`, 4-step `StudentRegistrationPage`, and optional `RecruiterRegistrationPage`), and `1.6` (six role-specific dashboard layouts, `64px` topbar refinement, `DevPreviewPanel` extraction, C1 `#F1F5F9` dashboard canvas & C2 `Inter` tabular KPI adoption, concise sidebar labels, and owner manual browser acceptance) are **Completed**. Next scheduled task: **Task `1.7`** (pending Task `1.6` Git synchronization and explicit owner approval); `Q03`, `Q05`, `Q06`, `Q08`, `Q13`–`Q15`, `Q21`, `Q23`, `Q25`, and `Q30` remain `PENDING CONFIRMATION`.
- **Approved Stage 1 UI/UX Direction (Tasks `1.2` & `1.6`):** Clean light-themed SaaS workspace (`#F8FAFC` auth/placeholder canvas, `#F1F5F9` dashboard workspace canvas, `#FFFFFF` cards), deep navy sidebar (`#0F172A`, muted `#94A3B8`), `64px` header bar, restrained blue accent (`#2563EB`), `Inter` typography (including `Inter` Semibold `tabular-nums` KPI metric values on dashboards) + `JetBrains Mono` for technical/code values, generous spacing, plain-English labels (never exposing internal IDs like `Q06` or `Q30` in user-facing UI), and keeping `DesignSystemShowcase` and `DevPreviewPanel` strictly dev-only and excluded from production builds.

---

## 3. Stage-by-Stage Plan (`§7`)

| Stage | Title & Objective | Dependencies | Tasks | Key Deliverables & Testing Focus |
| :---: | :--- | :--- | :--- | :--- |
| **0** | **Project Planning & Environment Setup** — Align on requirements, stack, architecture, tools, Git, rules, and baseline docs. | None | `0.1`–`0.10` | Approved master plan, folder skeleton, Node + PostgreSQL 19 local setup, `.gitignore` + public GitHub repo, `AGENTS.md`, baseline `docs/`, roadmap sign-off (`0.10`). |
| **1** | **UI/UX Design & Frontend Foundation** — Build responsive role-specific dashboard shells and reusable components with dummy data. | Stage 0 (`Q02, Q08, Q03` inform `1.5`–`1.6`) | `1.1`–`1.9` | Runnable React + Vite + Tailwind + TS app in `frontend/`; neutral UI; 6 role dashboard shells; reusable tables/forms/badges; smoke & responsive checks. |
| **2** | **Backend & Database Foundation** — Configure Express, connect PostgreSQL 19, establish migrations, validation, and API health check. | Stage 0 (`Q11, Q12, Q17` inform `2.3`) | `2.1`–`2.8` | Express TS modular monolith in `backend/`; PostgreSQL connection & Prisma/SQL compatibility verified; Zod validation; safe error handler; `/api/v1/health` DB test. |
| **3** | **Authentication & Role-Based Access** — Implement login, PostgreSQL sessions + CSRF, user management, and backend RBAC enforcement. | Stage 2 + Matrix (`Q02, Q05, Q13–Q16`) | `3.1`–`3.7` | Auth flow, seeded synthetic role accounts, `requireAuth` / `requireCsrf` / `requirePermission` middleware, Super Admin user controls, `401`/`403` security tests. |
| **4** | **Student Registration & Verification** — Enable 20-field registration, multi-semester storage, private bonafide uploads, Senior/Faculty review, and audited corrections. | Stage 3 (`Q18–Q22, Q04`) | `4.1`–`4.10` | Multi-step registration form, `academic_records` (1–8+ semesters), private upload & authorized streaming, Senior & Faculty review queues, correction & audit logs, isolation tests. |
| **5** | **Company & Recruiter Management** — Support T&P-managed companies, optional recruiter requests/approvals, multiple recruiters, and HR privacy. | Stage 3 (`Q08, Q15, Q23`) | `5.1`–`5.7` | Hybrid company/recruiter onboarding, approval gate, many-to-many company-recruiter links, DTO HR-contact stripping verified by API tests. |
| **6** | **Job Announcements & Eligibility Engine** — Build drive/JD creation, per-drive criteria, approval gates, and explainable eligibility evaluation. | Stages 4 & 5 (`Q04, Q06, Q19, Q20, Q24–Q26`) | `6.1`–`6.9` | Drive builder (stipend vs. CTC separated), per-drive criteria, automatic eligibility engine (`ELIGIBLE`, `INELIGIBLE` with reasons, `PENDING_VERIFICATION`, policy block), boundary tests. |
| **7** | **Student Applications** — Allow eligible students to apply once per drive, track status, and withdraw per approved policy. | Stage 6 (`Q24, Q27`) | `7.1`–`7.8` | Eligible Opportunities & Job Details (no HR info), backend-enforced application API, unique `(student_id, drive_id)` constraint, policy-controlled withdrawal, duplicate/bypass tests. |
| **8** | **Shortlisting & Recruitment Management** — Support configurable drive rounds, applicant export, and Excel bulk uploads with parsing, roll-number matching, preview, and explicit confirmation. | Stage 7 (`Q07, Q28–Q31`) | `8.1`–`8.10` | Applicant dashboard & export, configurable rounds & upload intake (`8.3`), Excel parsing, column mapping, validation & roll-number matching (`8.4`), upload preview, error handling & confirmed application of results (`8.5`), OA/interview/final selection history, malformed Excel tests. |
| **9** | **Notifications & Communication** — Deliver sanitized in-app and email notifications across placement milestones with delivery logs. | Stages 4–8 (`Q09`) | `9.1`–`9.8` | In-app notification center, announcements, lifecycle event triggers, async email dispatch & delivery logs; zero HR contact leakage verified. |
| **10** | **Placement Analytics & Reports** — Build filterable dashboards and Excel reports separating unique students placed from total offers and stipends from CTC. | Stages 4, 6, 7, 8 (`Q30`) | `10.1`–`10.8` | Analytics dashboard (season/branch/company/role filters), ground-truth verified unique vs. offer counts & compensation metrics, Excel report export. |
| **11** | **Security, Quality Assurance & Testing** — Perform full RBAC, privacy, OWASP, file upload, stress, backup/restore, and E2E audits. | Stages 1–10 (`Q17, Q31`) | `11.1`–`11.11` | Route-by-route RBAC & isolation audit, OWASP hardening, upload/Excel stress tests, PostgreSQL backup/restore drill, full synthetic E2E suite passing. |
| **12** | **Deployment & Institutional Launch** — Configure secure production hosting, HTTPS, private storage, backups, and controlled pilot rollout. | Stage 11 + Institutional approvals (`Q10, Q32`) | `12.1`–`12.11` | Production frontend/backend/PostgreSQL + TLS, private object storage, automated backups & monitoring, synthetic data removal, live smoke checks, pilot rollout plan. |

*(Roadmap Sign-Off & `Q33` Note — Task `0.10`: `Q33` was resolved in Task `0.10` by keeping configurable rounds & upload intake in `8.3`, assigning Excel parsing, validation & roll-number matching to `8.4`, and assigning preview, error handling & confirmed result updates to `8.5`. Owner roadmap sign-off covers the **development sequence and currently confirmed scope**, not unresolved institutional policies `Q02`–`Q32`, which remain `PENDING CONFIRMATION`.)*
