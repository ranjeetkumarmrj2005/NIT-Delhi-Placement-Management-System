# NIT DELHI PLACEMENT MANAGEMENT SYSTEM (PMS)
# MASTER DEVELOPMENT PLAN

> **Document Status:** Stage 0 Completed (`0.1`–`0.10`) — Approved Development Roadmap Baseline  
> **Workspace Path:** `c:\Users\hp\Desktop\Placement_Project`  
> **Development Mode:** Stage 0 Complete — Ready for Stage 1 Review (No application code, packages, or database tables created yet)  
> **Important Notice:** This is an independent software development and portfolio project designed for placement management workflows; it is **not** officially endorsed, hosted, or deployed by NIT Delhi. Do not use the official NIT Delhi logo, branding, or claim official institutional endorsement unless formal authorization is obtained from the appropriate NIT Delhi authorities.

---

## How to Read This Document

Because you are learning software development while building this system, this document avoids unexplained jargon. Whenever an important technical term appears, it explains:
- **What it means** in plain English,
- **Why it is required**, and
- **How it fits into the NIT Delhi PMS**.

Throughout this plan, requirements and design choices are strictly separated into three labels:
- **CONFIRMED:** Explicitly specified or approved by you in the Master Project Instruction.
- **PROPOSED:** Recommended by your technical architect/mentor for your review and approval.
- **PENDING CONFIRMATION:** Decisions that require your input or confirmation from the NIT Delhi Training & Placement (T&P) Cell.

---

## 1. Project Overview

### 1.1 Purpose and Vision
The **NIT Delhi Placement Management System (PMS)** is a centralized, web-based software platform designed for the Training and Placement (T&P) Cell of the National Institute of Technology Delhi.

Its goal is to replace fragmented, manual coordination—currently spread across Google Forms, Google Sheets, WhatsApp groups, emails, and Excel files—with one reliable, secure, role-based platform covering the **entire recruitment lifecycle**:
1. Student registration, academic profile management, and document verification.
2. Company and recruiter management (supporting both T&P-managed and optional recruiter self-service).
3. Job announcements and configurable recruitment drives.
4. Automatic, explainable eligibility checking.
5. Student applications and withdrawal tracking.
6. Multi-round shortlisting, online assessment (OA), interview, and final selection management (including Excel import/export).
7. Centralized in-app and email notifications.
8. Accurate placement statistics and analytics.
9. Role-based access control and full audit logging.

This is intended to be a **real, institution-grade software system**—not a static website, UI mockup, or toy student project.

### 1.2 Core Product Principles
1. **T&P Cell as Central Authority (CONFIRMED):** The T&P Cell remains the central controller of all recruitment activities.
2. **Hybrid Recruiter Model (CONFIRMED):** Recruiters may use the portal if approved, **but the system must function 100% smoothly even if recruiters never log in** and communicate only via email or spreadsheets.
3. **Recruiter Privacy by Default (CONFIRMED):** Recruiter HR names, direct emails, and phone numbers are confidential and must never be visible to students unless explicitly authorized and logged.
4. **Student Data Integrity (CONFIRMED):** Students submit their own registration data and bonafide certificate, but **cannot directly edit submitted records**. Corrections require authorized T&P intervention and leave an audit trail.
5. **No Hardcoded Institutional Policies (CONFIRMED):** Placement policies (such as one-offer limits, dream-company rules, or withdrawal policies) must be configurable rather than invented or hardcoded.
6. **Gradual, Test-Driven Growth (CONFIRMED):** Build in 13 small, verifiable stages (Stage 0 to Stage 12) rather than all at once.

### 1.3 Requirement Classification Summary

| Category | Examples from Master Instructions |
| :--- | :--- |
| **CONFIRMED** | • Six user roles (Student, T&P Coordinator, Senior T&P Coordinator, Faculty Coordinator/T&P Officer, Recruiter/HR, Super Admin).<br>• Student registration fields (personal, academic, resume link, PwD status, bonafide upload) organized into logical sections.<br>• Students cannot edit submitted records directly; authorized coordinators update with audit logs.<br>• Multi-semester academic record support (not hardcoded to 4 semesters).<br>• Hybrid company/recruiter model; multiple recruiters and multiple drives per company.<br>• Recruiter contact privacy from students.<br>• Per-drive eligibility criteria & automatic eligibility engine with clear ineligibility reasons and pending-verification state.<br>• Configurable recruitment rounds per drive; distinct stage statuses.<br>• Excel import/export with column mapping, preview, and confirmation before saving.<br>• In-app notifications (plus email support planned; no WhatsApp automation assumed in V1).<br>• Analytics distinguishing unique students placed vs. total offers, and internship stipends vs. full-time CTC.<br>• Modular monolithic architecture; backend-enforced RBAC; synthetic data during development. |
| **PROPOSED** | • Using **TypeScript** for both React frontend and Node.js/Express backend for early bug detection.<br>• Using **PostgreSQL** with **Prisma** (or a structured SQL migration tool) for clean database schema management.<br>• Using **Vite** for fast React builds, **Tailwind CSS** for styling, and **Zod** for input validation.<br>• Using **SheetJS (`xlsx`) / ExcelJS** for safe Excel parsing and export.<br>• Using **JWT + HttpOnly cookies** (or session cookies) with **Argon2id / bcrypt** password hashing.<br>• Local private file storage in development, migrating to private cloud object storage (e.g., S3-compatible with signed URLs) in production.<br>• Adding a structured **"Correction Request" workflow** inside the student portal (as a formal way to contact T&P) vs. offline email/desk requests. |
| **PENDING CONFIRMATION** | • Exact authentication method (Email + Password vs. NIT Delhi Google/Microsoft Single Sign-On).<br>• Official NIT Delhi placement policies (offer caps, dream/super-dream tiers, withdrawal cutoffs, sensitive attribute rules).<br>• Exact academic year, semester update schedule, and backlog history rules.<br>• Actual Excel/Google Sheet column templates used by T&P and recruiters.<br>• Which specific actions require mandatory Faculty Coordinator approval.<br>• Official email server/domain details, hosting budget, server infrastructure, and data retention policy.<br>• Whether external recruiters will receive portal access in V1 or a later phase. |

---

### 1.4 Task 0.1 requirements record — Student registration and academic verification

The project owner's Task 0.1 clarification defines the current registration form and the evidence used for academic verification. This record guides Stage 4 registration and verification and Stage 6 eligibility.

**CONFIRMED — Current registration form**

At the beginning of the placement season, each student completes the following fields and uploads a bonafide certificate with the form.

1. Email Address (institutional email)
2. Personal Email ID
3. Full Name
4. Roll Number
5. Branch
6. Date of Birth
7. Gender
8. CGPA (up to 4th Semester for the current registration format)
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
19. Any Active Backlog?
20. Is PwD?

The CGPA field asks for one cumulative value through the fourth semester in the current format. Academic records must support later semester updates. The backlog field asks whether the student currently has any active backlog.

**CONFIRMED — Submission, evidence, and eligibility**

1. The student submits the completed form with the required certificate. Submission makes the entire submitted profile read-only for that student.
2. The certificate stays private. The backend checks permission to access that specific document before serving it (§§3.2–3.3 and 10).
3. An authorized T&P reviewer compares the submitted CGPA and active backlog status with the certificate. The certificate supplies official supporting evidence for those two claims only. Personal details fall outside this check. Review is manual. Any future automatic verification using optical character recognition (OCR) requires separate approval.
4. If both values match, the academic information can be marked verified through the authorized workflow. A discrepancy in either value requires the reviewer to flag the record for authorized T&P review or correction.
5. Preserve the original submitted values after every correction. Record the field, old and new values, who made the change, when, and why (§6). Corrected academic information goes through verification before use in a final eligibility decision.
6. Final placement eligibility decisions use only appropriately verified academic information. While the required evidence awaits review or a discrepancy remains unresolved, eligibility stays pending verification (§7, Stage 6).

**PROPOSED — Correction request channel**

An in-portal form would let a student request a correction. Authorized T&P personnel would make and audit the edit (§§1.3 and 13).

**PENDING CONFIRMATION — Institutional workflow**

Section 13 leaves the correction request channel, timing and method of later semester updates, backlog history rules, and cases requiring faculty sign-off open. Collecting gender and PwD status in the registration form grants no authority to use either field as an eligibility criterion.

---

### 1.5 Task 0.1 requirements record — Roles, recruitment, and delivery

Read each table under its classification heading. The source column points to the section that defines the behavior. “Owner instructions” means the project owner's development rules for this PMS. The approved registration record in §1.4 supplies the exact field list and evidence rules. The review examples below describe expected behavior for later implementation.

#### CONFIRMED — Six roles and their responsibilities

| Role | Responsibility and access boundary | Review example | Source |
| --- | --- | --- | --- |
| Student | Submits registration, views personal verification and eligibility decisions, applies, and tracks personal rounds, notices and results. | A student can read their own result. The backend denies access to a peer's profile or certificate. | §§1.4, 3.1–3.3 |
| T&P Coordinator | Manages companies, drives, approved announcements, applications, spreadsheets, rounds, communications and placement records within assigned permissions. | A coordinator runs a drive for a company that uses email throughout. Publishing follows the applicable approval workflow. | §§1.2, 3.1–3.3 |
| Senior T&P Coordinator | Performs placement operations, inspects private evidence as authorized, verifies academic claims, flags discrepancies and records authorized corrections. | A backlog discrepancy leads to review and the original submission remains retrievable. | §§1.4, 3.1–3.3 |
| Faculty Coordinator / T&P Officer | Oversees verification and coordinator activity, reviews reports, approves or rejects decisions, records reasons for overrides, and approves companies or drives where required. | A reviewer can trace a faculty override to the officer and recorded reason. | §§2.2, 3.1–3.3 |
| Recruiter / HR | With approved access, requests company registration, proposes job details, compensation and criteria, views explicitly shared company or drive data and submits results for T&P review. | A recruiter for one company cannot retrieve another company's applicant list or a student's bonafide certificate. | §§1.2, 3.1–3.3 |
| Super Admin | Manages accounts, roles, permissions, settings, audit inspection and platform health. Routine academic verification or recruitment requires a separately assigned operational role. | An account holding only Super Admin can deactivate a user. It has no authority to verify that user's CGPA. | §§3.1–3.3, 7 Stage 3 |

#### CONFIRMED — Placement lifecycle

| Lifecycle phase and actor | Required behavior | Review example | Source |
| --- | --- | --- | --- |
| Onboarding and verification — student and authorized reviewers | Register once for the season using §1.4, guard against duplicate registrations, lock on submission, review the two academic claims, flag discrepancies and audit corrections. | Even a high submitted CGPA leaves eligibility pending while verification is outstanding. | §§1.3–1.4, 2.2 steps 1–3, 7 Stage 4 |
| Company and drive — T&P and optionally the recruiter | T&P remains responsible for the drive. Support multiple recruiters and drives per company. Record the job description, dates, compensation type and units, drive-specific criteria and ordered rounds. Publish following the approvals required for that drive. | T&P creates and publishes a drive from an emailed job description without creating a recruiter login. | §§1.2–1.3, 2.2 steps 4–6, 7 Stages 5–6 |
| Eligibility — system and student | Evaluate verified data against the drive criteria and applicable configured institute policy. Explain the decision, distinguish pending verification, and recalculate when criteria change. | A student sees which published criterion their verified record misses. Only confirmed institutional rules may affect the outcome. | §§1.2–1.4, 2.2 step 7, 7 Stage 6 |
| Application and withdrawal — student and T&P | Show published opportunities and eligibility. Enforce eligibility, deadline and one application per student per drive on the backend. Track submission, policy-controlled withdrawal and history. T&P can export the approved applicant list. | Two submissions for the same student and drive produce one application. The student can track its status. | §§2.2 steps 8–9, 3.3, 7 Stages 7–8 |
| Selection rounds — T&P and optionally the recruiter | Map incoming spreadsheet columns, match roll numbers, identify duplicate and unmatched rows, and preview before confirmation and saving. Support drive-specific shortlists, online assessments and interviews with separate round results and stage history. | T&P processes an emailed result sheet. An unknown roll number is flagged in preview and cannot assign a result to a different student. | §§1.3, 2.2 steps 10–12, 7 Stage 8 |
| Offers and communication — T&P, system and student | Record final selections and offer outcomes. Send in-app and email notifications covering announcements, eligibility, application updates, schedules, round results and final decisions. Track delivery history. WhatsApp automation is outside V1. | T&P records an emailed final selection. The affected student sees their result and notice. The entire drive can close without a recruiter signing in. | §§1.1–1.3, 2.2 steps 11–13, 4.1, 7 Stages 8–9 |
| Reporting — authorized T&P and faculty users | Report registration, verification, eligibility, applications and outcomes by season, branch, company and job role. Count distinct placed students separately from offers. Keep monthly internship stipends and annual full-time CTC in separate statistics and export placement reports. | Two qualifying full-time offers to one synthetic student contribute one distinct student and two offers. A monthly stipend belongs in its own compensation summary. | §§1.3, 2.2 step 14, 3.3, 7 Stage 10 |

#### CONFIRMED — Privacy, architecture, and development constraints

| Requirement and responsible party | Review example | Source |
| --- | --- | --- |
| The backend authenticates the caller, checks permission for the action, and checks access to the specific record or document. Student profiles, academic evidence and round histories have restricted access. | Fetching a peer's certificate directly is denied even if the caller knows its identifier. Recruiter sharing excludes private academic documents. | §§1.4, 3.2–3.3, 10–11 |
| T&P and the system protect confidential recruiter names, direct emails and phone numbers across student-accessible responses, drive listings, notifications and exports. | Review the data sent to a student as well as the rendered announcement. Neither contains private HR contacts. | Owner instructions, §§1.2, 3.3, 10–11 |
| The team builds one backend organized into feature modules. Security and business rules run on the server. Audit history identifies significant edits, verification overrides and changes of access. | Trace who corrected an academic value, when and why, and compare it with the original. | §§1.2–1.4, 3.2, 4.1, 5.1, 10 |
| Use synthetic student and recruiter data during development, keep secrets out of Git, and obtain institutional authorization for branding and review before real onboarding. | A demonstration uses fictional participants and private test files. Its materials make no claim of institutional endorsement. | Owner instructions, plan opening notice, §§4.1, 10, 12 |
| Follow Stages 0–12 in order and work on one approved numbered task at a time. Explain changes first, verify acceptance criteria, record outcomes and obtain review before closure. Use Git and GitHub beginning with the scheduled setup task. | A documentation task has a recorded verification result and a review decision. Application tests and environment checks belong to their dependent stages. | Owner instructions, §§1.2, 4.1, 7–9, 11, 14 |

#### PROPOSED — Implementation choices

| Choice for later review | Source |
| --- | --- |
| React, Vite, Tailwind and TypeScript for the frontend, Node.js and Express for the backend, PostgreSQL with Prisma or another migration tool, Zod for validation, and ExcelJS or SheetJS for spreadsheets. Task 0.3 owns stack approval. | §§1.3, 4.1, 7 Stage 0 |
| The folder layout, conceptual entities and relationships, eligibility cache, API shapes, status names and storage schema illustrate a design for the required behaviors. Schema review belongs to Stage 2. | §§5–6, 7 Stages 0 and 2 |
| Candidate mechanisms include cookie-based sessions or tokens, password hashing for password login, private disk or object storage, file checks, email delivery tooling, archiving, encrypted backups and restore drills. The draft's specific tools and deployment design require review. | §§4.1, 5.1, 7 Stages 3, 9, 11–12, 10 |
| The portal correction request in §1.4 would route a student's request to authorized staff. | §§1.3–1.4, 13 item 3 |

#### PENDING CONFIRMATION — Decisions and limits of the available requirements

| Decision or conflict | Effect on later work | Source |
| --- | --- | --- |
| The project owner must select the stack. The owner and institutional IT must establish which login method is available. | Resolve the stack in Task 0.3 and authentication before building login. The temporary password option in Stage 3 is a proposal. | §§4.1, 7 Stages 0 and 3, 13 items 1–2 |
| T&P must specify the correction channel, later academic update schedule and source, backlog history rules, and which decisions require faculty sign-off. Task 4.8 mentions authorized T&P editors, while §3.3 denies ordinary coordinators post-submission editing. | Apply the approved lock at submission. Reserve corrections for explicitly authorized staff. Faculty oversight in §2.2 establishes a capability. Its mandatory triggers still require a policy decision. | §§1.4, 2.2, 3.3, 7 Stages 4–6, 13 items 3–5 |
| The registration form supplies a yes/no backlog answer. The conceptual eligibility model also mentions numeric counts and graduation year. Their authoritative source for drives that need them is unspecified. | A “yes” establishes the presence of a backlog only. Preserve the approved 20 fields and resolve missing inputs before using a count or graduation-year rule. | §§1.4, 6.2, 7 Stage 6 |
| T&P must confirm offer limits and tiers, withdrawal deadlines or penalties, and any permitted use of sensitive attributes. | Keep institute policy configurable and independent of a company's criteria. Example thresholds are illustrative. | §§1.2–1.4, 6.2, 13 item 6 |
| T&P must identify spreadsheet formats, data fields approved for sharing with each recruiter, conditional staff permissions, and whether external portal access opens in V1. | Use synthetic sheets for development. T&P-only operation works in either rollout. | §§1.2–1.3, 3.3, 7 Stages 5 and 8, 13 items 7–8 |
| Section 1.2 mentions a logged recruiter-contact disclosure exception. Section 3.3 and the owner's confidentiality rule prohibit student exposure. Authority and scope for any exception have not been established. | Apply the confirmed confidentiality requirement to every student-facing output. An audit entry alone grants no access. | Owner instructions, §§1.2, 3.3, 10 |
| T&P must define which offer outcomes count a student as placed. | Set the counting rule before validating Stage 10 totals, including offers later declined. | §§6.2, 7 Stage 10, 11 |
| IT and T&P must confirm sender and email service, hosting, budget, infrastructure, retention and institutional privacy or pilot approvals. The plan gives no measurable load or availability targets. | Establish email settings for Stage 9 and operating targets, retention and approvals before production sizing or rollout. | §§1.1, 4.1, 7 Stages 9 and 11–12, 10, 13 items 9–10 |

**Reading the draft.** Section 2.2 names 20 steps but enumerates 14. The lifecycle table above traces all 14 across the five named phases. Section 4.1 and Stage 9 specify email delivery, which §1.3 describes as planned. Section 15 suggests bundling tasks, the Stage 2 dependency allows overlap, and §8 assumes Git already exists. The owner's sequential approval workflow and Task 0.7 Git setup govern the order of work. These discrepancies are recorded here for review.

---

## 2. Current Placement Process vs. Proposed System

### 2.1 How Placement Works Today (Current Pain Points)
Currently, NIT Delhi T&P activities rely on disconnected manual tools:
- **Student Data:** Collected via Google Forms into Google Sheets. Typos, duplicate roll numbers, and unverified CGPA values are hard to catch.
- **Verification:** Coordinators manually cross-check PDFs/bonafide certificates against spreadsheets without a unified audit trail.
- **Job Announcements & Eligibility:** T&P manually filters spreadsheets by branch, CGPA, and backlogs, then sends messages via WhatsApp groups or emails. Students often ask whether they are eligible.
- **Applications:** Separate Google Forms are created for almost every company. Students can accidentally submit twice or apply when ineligible.
- **Shortlists & Results:** Recruiters send Excel sheets with varying column names. Coordinators manually match roll numbers and update master sheets.
- **Analytics:** End-of-season reports (unique placements vs. total offers, branch-wise stats, median CTC) require error-prone manual spreadsheet formulas.

### 2.2 The 20-Step End-to-End Recruitment Lifecycle in the PMS

| Phase | Lifecycle Step | How the PMS Improves It |
| :--- | :--- | :--- |
| **Setup & Onboarding** | 1. Student registers, enters academic details, uploads bonafide certificate.<br>2. Senior Coordinator verifies data against certificate.<br>3. Faculty Coordinator reviews/approves or overrides with reason. | Eliminates duplicate forms; locks verified records; ensures eligibility uses only verified data; records every change in audit logs. |
| **Company & Drive** | 4. Company approaches T&P (or submits optional recruiter request).<br>5. T&P creates/approves company & recruitment drive with custom eligibility rules & rounds.<br>6. Drive is published (after faculty approval if required). | Supports multiple jobs per company, protects HR contact info from students, and removes rigid one-size-fits-all round templates. |
| **Eligibility & Apply** | 7. Eligibility engine evaluates verified students and lists reasons for ineligibility.<br>8. Eligible students view details and apply from their dashboard.<br>9. T&P exports clean applicant list for the recruiter. | Instant visibility in "Eligible Opportunities"; prevents duplicate or ineligible applications; one-click clean Excel export. |
| **Selection Rounds** | 10. Recruiter sends shortlist -> T&P uploads Excel -> matches roll numbers -> previews -> confirms.<br>11. Shortlisted students receive OA schedule notifications.<br>12. OA results uploaded -> interview rounds managed -> final selections recorded. | Flexible column mapping handles varying recruiter Excel formats; preview prevents accidental overwrites; structured stage history prevents status mix-ups. |
| **Closure & Insights** | 13. Final placement records updated & students notified.<br>14. Analytics dashboards update unique placed count, total offers, branch stats, and CTC/stipend metrics. | Real-time, accurate institutional reporting with zero manual formula errors. |

---

## 3. User Roles and Access Control

### 3.1 Role Descriptions

1. **Student**
   - Registers on the platform, completes the multi-section registration form, and uploads their bonafide certificate.
   - Views own profile, verification status, job announcements, eligibility status (including exact reasons if ineligible or pending verification), eligible opportunities, application statuses, round-by-round progress, notifications, and final selection details.
   - **Strict Restrictions:** Cannot view other students' private data; cannot edit submitted profile fields directly (must contact T&P for corrections); cannot view recruiter HR contact details.
2. **T&P Coordinator**
   - Manages day-to-day placement operations according to assigned permissions: creates/manages companies, creates recruitment drives, reviews job descriptions, publishes approved announcements, views eligible students, manages applications, exports applicant sheets, uploads shortlists/OA/interview/final results, manages recruitment rounds, sends notifications, and maintains placement records.
3. **Senior T&P Coordinator**
   - Has operational duties plus **student verification authority**: views student records, inspects uploaded bonafide certificates and supporting documents, verifies CGPA and active backlog status, flags discrepancies, and executes authorized student-data corrections (all logged).
4. **Faculty Coordinator / T&P Officer**
   - Institutional oversight and governance: reviews Senior Coordinator verification decisions, approves/rejects/overrides verification decisions (must record a reason), reviews and approves companies/drives where required by policy, monitors coordinator activity, and views comprehensive analytics and reports.
5. **Recruiter / HR**
   - Optional external role (subject to institutional approval): submits company registration requests, submits job descriptions, proposes eligibility criteria and compensation details, views recruitment data explicitly shared with their company, and submits shortlists/results.
   - *Note:* If a recruiter never uses the portal, T&P Coordinators perform these actions on their behalf.
6. **Super Admin**
   - System-level administration: manages user accounts, roles, permissions, access control, system settings, audit-log inspection, and platform health monitoring.
   - **Boundary:** Does *not* perform routine academic verification or day-to-day recruitment operations unless explicitly assigned a separate operational role.

### 3.2 Access-Control Principle (CONFIRMED)
> **Rule:** Never implement security merely by hiding buttons in the frontend UI. Every single API endpoint in the backend must independently verify **who the user is (Authentication)**, **what role/permissions they hold (Authorization)**, and **whether they own or are permitted to see that specific record (Resource Ownership / Scope)** before returning or modifying data.

### 3.3 Preliminary User-Role Permission Matrix

Legend: `Yes` = Permitted | `Own` = Only own records | `Scoped` = Only assigned/shared company or drive | `Cond.` = Conditional / Pending institutional confirmation | `No` = Strictly denied

| Module / Action | Student | T&P Coordinator | Senior T&P Coord. | Faculty Coord. / TPO | Recruiter / HR | Super Admin |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Register & Submit Student Profile** | Own | No | No | No | No | No |
| **View Student Private Profiles** | Own | Cond. (Op. need) | Yes | Yes | Cond. (Applicants only, no sensitive docs) | Audit/Admin only |
| **Edit Student Profile After Submission** | No | No | Yes (Authorized + Logged) | Yes (Override + Logged) | No | No (System accounts only) |
| **View Bonafide / Academic Documents** | Own | No (Unless authorized) | Yes | Yes | No | No |
| **Verify / Flag Student Academic Data** | No | No | Yes | Yes | No | No |
| **Approve / Override Verification Decision** | No | No | No | Yes (Reason required) | No | No |
| **Create / Edit Company Records** | No | Yes | Yes | Yes | Own (Request/Draft) | No |
| **Approve Recruiter / Company Registration** | No | Cond. | Cond. | Yes (Policy-based) | No | Account activation |
| **View Recruiter Private Contact Info** | **No (Strictly Forbidden)** | Yes | Yes | Yes | Own | Cond. (Admin support) |
| **Create / Edit Recruitment Drives & JDs** | No | Yes | Yes | Yes | Own (Draft/Propose) | No |
| **Approve / Publish Recruitment Drive** | No | Cond. (Publish approved) | Cond. | Yes (Where required) | No | No |
| **View Published Job Announcements** | Yes | Yes | Yes | Yes | Own | Read-only if needed |
| **Apply / Withdraw Application** | Own (Eligible + Policy) | No | No | No | No | No |
| **Export Applicant Lists (Excel)** | No | Yes (No private HR info) | Yes | Yes | Scoped (Approved list) | No |
| **Upload Shortlists / OA / Interview / Final Results** | No | Yes (With preview) | Yes (With preview) | Yes | Scoped (Submit for T&P review) | No |
| **Send Placement Notifications** | No | Yes | Yes | Yes | No | System alerts |
| **View Analytics & Placement Reports** | No (Own summary only) | Operational | Operational | Full | Own drive stats | System metrics |
| **Manage Users, Roles & Permissions** | No | No | No | Cond. (Coord. oversight) | No | Yes |
| **View Full System Audit Logs** | No | No | Verification history | Yes (Oversight) | No | Yes |

*Items marked `Cond.` are awaiting institutional confirmation from NIT Delhi T&P Cell (see Section 13).*

---

## 4. Technology Stack

### 4.1 Task 0.3 technology decisions

The project owner's Task 0.3 instruction approves the core stack and identifies a preferred session architecture. This section records the current decisions. The proposal labels in §§1.3 and 1.5 describe the earlier planning baseline. A library named in a later roadmap example still requires selection for its stage unless this record explicitly confirms it.

| Layer | Decision | Purpose and fit for the PMS | Alternative and trade-off |
| --- | --- | --- | --- |
| Browser application | **CONFIRMED — React + Vite** | React components let the six dashboards reuse accessible form controls, tables and status displays. Vite runs the frontend development server and builds static assets that can be served alongside the API. | Next.js offers server rendering and an additional server-side application model. The authenticated dashboards already have a dedicated Express backend. |
| Language | **CONFIRMED — TypeScript for frontend and backend** | Types help catch mistakes such as passing a round outcome where a verification status is expected. API inputs still require validation when received. | Plain JavaScript takes less initial configuration and leaves more type mismatches to tests and runtime checks. |
| Styling | **CONFIRMED — Tailwind CSS** | Utility classes support consistent responsive layouts across registration, review queues and applicant tables. Shared components keep repeated styling in one place. | CSS Modules give finer control over individual stylesheets and require the team to maintain more styling conventions. |
| Backend | **CONFIRMED — Node.js + Express** | Node.js runs the server. Express routes requests to feature modules in one application. Authentication, permissions and record access are checked server-side before a module reads a certificate or changes a placement record (§3.2). | NestJS provides more framework conventions and requires learning its module and dependency-injection model. |
| Database | **CONFIRMED — PostgreSQL** | Related records link students, drives, applications and rounds. A unique constraint can enforce one application per student per drive. A transaction can commit a confirmed import and its history together. | SQLite is simpler to run locally. Using PostgreSQL across development and deployment lets us test the intended database's constraints and concurrent writes. |
| Database access and migrations | **PROPOSED — Prisma ORM is recommended** | Its typed client supports routine module queries. Migrations are reviewable changes to database structure. Inspect the generated SQL for constraints and data changes before applying it in Stage 2. | The PostgreSQL driver (`pg`) with SQL migrations offers direct control over complex reports and requires more manual mapping of query results to types. |

The existing **CONFIRMED** choices include the modular monolith and Git with GitHub (§§1.3 and 7). In-app and email notifications are confirmed capabilities for Stage 9. Service and package choices appear in §4.3.

### 4.2 Sessions and institutional login

**CONFIRMED preference — PostgreSQL-backed server-side sessions.** After successful login, the backend issues a fresh, opaque session ID and stores session state in PostgreSQL. The browser carries the ID in an `HttpOnly` cookie, with `Secure` over HTTPS and a `SameSite` setting compatible with the login flow. The shared store lets backend instances recognize the same session and permits revocation on logout or account deactivation. It adds a database lookup to authenticated requests. A self-contained JWT can reduce those lookups but needs a strategy for early revocation and permission changes. Stage 3 owns the session adapter, expiry settings and tests. [Express session documentation](https://expressjs.com/en/resources/middleware/session/)

**CSRF protection.** Browsers attach cookies automatically. For a state-changing request such as confirming a shortlist, the server should also verify that the request came through the application. A session-bound CSRF token is the recommended Stage 3 mechanism, with `SameSite` as an additional defense. A valid session identifies the caller. The backend also checks their current permissions and their access to the particular drive or student record (§§3.2–3.3). [OWASP CSRF prevention guidance](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)

**PENDING CONFIRMATION — Institutional login method (Q02) and account provisioning (Q11).** Institutional single sign-on (SSO) could delegate identity verification to an IT-approved provider. Institutional email and password would place password storage and account recovery with the PMS. Either can establish the same backend session. IT must confirm the provider or password path, identity mapping, recovery and any external recruiter arrangements. T&P can run a drive without a recruiter account (§1.5).

### 4.3 Stage-specific recommendations

All entries in this table are **PROPOSED**. Evaluate each when its feature is scheduled.

| Stage | Candidate | Purpose and selection condition |
| --- | --- | --- |
| 1–11, as each feature is built | Vitest, React Testing Library, Supertest and Playwright | Use Vitest for eligibility rules, React Testing Library for form behavior, Supertest for API and permission tests, and Playwright for a synthetic browser journey across roles. Each tests a different failure mode. |
| 2 and 4 | Zod | Validate incoming form and API data at runtime. JSON Schema with Ajv is an alternative if other systems need a language-independent schema. |
| 3 | Express session middleware with a PostgreSQL store adapter | Evaluate compatibility with the selected Node.js and Express releases and verify expiry, revocation and CSRF behavior. If a password path is approved, evaluate Argon2id for hashing. |
| 4 and 12 | Multer for multipart uploads and private local storage during development | An upload library receives the file. The backend must separately check its type and size, keep it private and authorize each download. Use synthetic certificates during development. Institutional storage or private object storage remains a deployment decision. |
| 8 and 10 | ExcelJS | Evaluate workbook import and export against synthetic examples of the approved templates (Q07). Compare SheetJS if another workbook format is required. T&P preview, matching and confirmation remain application responsibilities. |
| 9 | Nodemailer with SMTP, or an approved provider's email API | SMTP can use an institutional mail relay. A provider API may supply delivery events specific to that service. Sender, provider and failure handling await IT's decision (Q09). |

### 4.4 Compatibility and deployment considerations

Node.js 24 LTS is the **PROPOSED** development baseline. Check the selected Vite, Express, TypeScript, PostgreSQL and Prisma releases together when the environment is set up in Task 0.6 and database access is configured in Stage 2. For Tailwind 4, review the supported browser versions against the devices students and coordinators will use. [Vite guide](https://vite.dev/guide/) · [Prisma system requirements](https://docs.prisma.io/docs/orm/reference/system-requirements) · [Tailwind browser compatibility](https://tailwindcss.com/docs/compatibility)

**PENDING CONFIRMATION — Production environment.** Hosting, budget and storage location (Q10), retention (Q17), load and recovery targets (Q31), and launch approvals (Q32) depend on institutional decisions. The frontend can be served with the Express API under one HTTPS origin. PostgreSQL and private files remain accessible through authorized backend operations. The deployment review in Stage 12 will verify those boundaries for the selected environment.

---

## 5. System Architecture

### Key Architecture Concepts Explained Simply

Before looking at diagrams and folders, here is what the key architectural terms mean in plain language:

| Concept | What it means | Why it is required in this PMS | Where & how it works |
| :--- | :--- | :--- | :--- |
| **Modular Monolith** | One unified backend application divided internally into independent feature folders ("modules"), instead of many separate servers. | Keeps setup, debugging, testing, and deployment simple for a beginner while preventing messy code as the system grows. | `backend/src/modules/` holds 12 feature modules (`students`, `drives`, `eligibility`, etc.) running inside one Express server. |
| **Frontend–Backend Separation** | The browser UI (`React`) never talks directly to PostgreSQL. It sends structured HTTP requests to the Express backend API. | Keeps database passwords, business rules, and security checks safely on the server where users cannot bypass them. | Frontend `services/` calls `/api/v1/...` routes on the Express backend over HTTPS. |
| **Middleware (Security Checkpoints)** | Small functions that run in order *before* a request reaches feature logic—like security checkpoints before entering a building. | Guarantees that login checks, CSRF checks, and permission checks cannot be forgotten on individual endpoints. | `backend/src/middleware/` runs session, CSRF, permission, and input validation checks on incoming requests. |
| **Layered Module Structure** | Splitting each feature module into focused files: **Routes** (URLs), **Schemas** (input checks), **Service** (placement rules), **Repository** (database queries), and **Serializer/DTO** (safe output formatting). | Prevents mixing SQL queries, security checks, and placement rules in one giant file; makes testing individual rules easy. | Inside each folder under `backend/src/modules/<module>/`. |
| **DTO / Response Filtering** | A "Data Transfer Object" step that picks *only* the fields a specific user role is allowed to see before sending JSON or exporting Excel. | Stops sensitive fields (like recruiter HR emails/phones or peer student details) from ever reaching a student's browser. | Implemented in each module's serializer before returning API responses, notifications, or exports. |
| **Private File Streaming** | Storing uploaded files outside the public website folder and serving them only through an authenticated backend route. | Ensures nobody can view a student's bonafide certificate or grade card by guessing a file URL. | `backend/storage/` (in development) accessed only via authorized `students` / `verification` download endpoints. |
| **Database Transaction** | A PostgreSQL guarantee that a group of related writes either **all succeed together** or **all cancel together**. | Prevents half-saved states—for example, updating a student's CGPA without saving its mandatory correction audit log. | Used inside module services (via Prisma/SQL transactions in Stage 2+) for corrections, applications, and confirmed bulk imports. |

### 5.1 How the pieces communicate

**CONFIRMED foundation (§§1.2–1.5 and 4).** The PMS has one Node.js and Express backend written in TypeScript. A *modular monolith* groups related work into features inside that application. For example, an application submission calls the eligibility module in the same running backend. Each module has a clear owner for its records and rules. The module map, request pipeline, folder layout and handoffs below are **PROPOSED** for Task 0.4 review.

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

| Component | Responsibility |
| :--- | :--- |
| Frontend | Displays role-appropriate screens, collects input and calls the API. A role-aware menu helps navigation. A caller can bypass the menu, so the backend independently checks every protected operation. |
| Backend | Validates input, establishes the caller's identity, checks permission and the target record, then calls the owning module. It selects the fields permitted for that recipient before returning a response, sending a notice or generating an export. |
| PostgreSQL | Stores structured records, session state, relationships, constraints and audit history. A transaction commits related writes together, such as a corrected CGPA and the history explaining that correction. |
| Private storage | Holds certificates and source workbooks outside public web assets. The backend associates a file with its submission or drive, checks that association and the caller's access on retrieval, and serves the authorized file. Production location and retention depend on Q10 and Q17. |

**Sessions and permissions.** PostgreSQL-backed server-side sessions are the confirmed preference (§4.2). After login the browser carries an opaque session ID in an HttpOnly cookie, secured over HTTPS with an appropriate SameSite setting. State-changing requests receive CSRF protection. A valid session establishes identity. The server must also check the current account, action, and scope, such as ownership of a student record or assignment to a company and drive. Apply these checks to downloads, exports, import previews and confirmations as well as ordinary reads and writes. Institutional SSO versus email/password and account provisioning remain PENDING CONFIRMATION (Q02, Q11).

**Step-by-step request & security pipeline (`PROPOSED` flow enforcing `CONFIRMED` rules).** Every protected call from React to Express follows this ordered sequence:

1. **HTTPS Request (`frontend/src/services/`):** Browser calls an API endpoint (e.g., `POST /api/v1/applications` or `GET /api/v1/students/:id/documents/:docId`), automatically sending the `HttpOnly` session cookie.
2. **Authentication Middleware (`requireAuth`):** Reads the session ID, looks up the active session in PostgreSQL, and attaches the caller's `userId` and active roles. Missing, expired, or revoked sessions stop immediately with `401 Unauthorized`.
3. **CSRF Middleware (`requireCsrf`):** For state-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`), verifies the session-bound CSRF token. Mismatches stop with `403 Forbidden`.
4. **RBAC Permission Middleware (`requirePermission`):** Checks whether the caller's role grants the requested action (for example, `student:verify` or `drive:publish`). Missing permission stops with `403 Forbidden`.
5. **Input Validation (`validateRequest`):** Checks request body, query parameters, and uploaded file size/type against strict schemas (such as Zod). Invalid input stops with `400 Bad Request` before touching business logic.
6. **Module Service & Record-Level Scope Check:** The owning module verifies *record ownership or assignment* (for example: a Student can only view their own profile and certificate; an approved Recruiter can only view drives assigned to their company).
7. **Database Transaction & Private File Access:** Reads/writes PostgreSQL atomically (committing audit history alongside sensitive edits) or streams a private file from non-public storage.
8. **Safe Response Serializer (DTO):** Filters out restricted fields (such as recruiter HR names, direct emails, and phone numbers on student-facing endpoints) and sends a consistent JSON response. Unhandled errors return safe generic messages without leaking internal stack traces.

### 5.2 Proposed folder layout

```text
Placement_Project/
├── NIT_DELHI_PMS_DEVELOPMENT_PLAN.md  # Master plan & progress checklist
├── DEVELOPMENT_LOG.md                 # Task-by-task completion & decision log
├── AGENTS.md                          # Permanent AI & coding rules (Task 0.8)
├── README.md                          # Project overview & setup guide (Task 0.9)
├── .gitignore                         # Blocks .env, node_modules, private storage (Task 0.7)
├── docs/                              # Project documentation folder (Task 0.5; files in Task 0.9+)
├── frontend/                          # Browser application (Folder in Task 0.5; app in Stage 1)
│   ├── public/                        # Static neutral assets only (no unauthorized NIT Delhi logos)
│   └── src/
│       ├── pages/                     # Screens grouped by role/module (student, tnp, senior, faculty, recruiter, admin)
│       ├── layouts/                   # Role-aware navigation bars, sidebars, and dashboard shells
│       ├── components/                # Shared form inputs, tables, badges, modals, and empty states
│       ├── services/                  # Typed API client calls to the Express backend
│       ├── hooks/                     # Reusable React logic (auth session state, table filters)
│       └── types/                     # Shared frontend TypeScript interfaces
└── backend/                           # Express modular monolith (Folder in Task 0.5; app in Stage 2)
    ├── prisma/                        # Proposed Stage 2 database schema & SQL migration history
    ├── storage/                       # Private dev uploads (bonafides, grade cards, Excel sheets; git-ignored, Stage 4+)
    ├── src/
    │   ├── config/                    # Runtime settings & validated environment variables
    │   ├── middleware/                # requireAuth, requireCsrf, requirePermission, validateRequest, errorHandler
    │   ├── utils/                     # Shared non-domain helpers (Excel parser wrapper, safe logger)
    │   └── modules/                   # 12 independent feature modules:
    │       ├── auth/                  # Login integration, sessions, CSRF tokens, logout
    │       ├── users/                 # User accounts, roles, permissions, scope assignments
    │       ├── students/              # Registration submission, academic records, docs, authorized corrections
    │       ├── verification/          # Certificate inspection, flags, Senior verify, Faculty override
    │       ├── companies/             # Companies, recruiters, approval state, HR contact isolation
    │       ├── drives/                # Job postings, compensation units, criteria, deadlines, round plans
    │       ├── eligibility/           # Automatic eligibility evaluation & configurable institute policies
    │       ├── applications/          # Student applications, duplicate guard, withdrawals, applicant export
    │       ├── recruitment/           # Configurable rounds, Excel column mapping/preview, offers
    │       ├── notifications/         # In-app notices, sanitized templates, email dispatch & delivery logs
    │       ├── analytics/             # Unique vs. offer counts, separate stipend/CTC stats, reports
    │       └── audit/                 # Append-only audit log writer and restricted audit reader
    └── tests/                         # Module unit tests, API integration tests, RBAC & privacy tests
```

#### Standard Internal Layout of a Backend Module (`PROPOSED`)
To satisfy our coding standard of separating database queries from business rules and protecting sensitive fields, each module under `backend/src/modules/<module>/` follows one predictable internal pattern:

| File pattern inside a module | Responsibility |
| :--- | :--- |
| `<module>.routes.ts` | Defines HTTP URLs, attaches `requireAuth`, `requireCsrf`, `requirePermission`, and validation middleware. |
| `<module>.schema.ts` | Runtime validation rules for incoming request bodies, URL params, and query filters. |
| `<module>.service.ts` | Core placement business logic, record-level ownership/scope checks, transaction coordination, and calls to `audit` / `notifications`. |
| `<module>.repository.ts` | Database queries (PostgreSQL/Prisma) isolated in one place so business rules stay readable and testable. |
| `<module>.serializer.ts` | Audience-specific DTO formatting (e.g., stripping private HR contacts from student responses and exports). |
| `<module>.types.ts` | TypeScript types and status constants owned by the module. |

#### When Planned Folders Are Created
Task `0.4` only documents this blueprint—**no folders are created yet**:
- **Task `0.5` (next task):** Creates the top-level skeleton folders (`docs/`, `frontend/`, `backend/`).
- **Stage 1:** Initializes the React + Vite + Tailwind + TypeScript structure inside `frontend/`.
- **Stage 2:** Initializes Node.js + Express + TypeScript, `backend/src/`, `backend/tests/`, and database migration folders (`backend/prisma/` if Prisma is confirmed in Stage 2).
- **Stage 4:** Adds `backend/storage/` (strictly outside public assets and ignored by Git) for synthetic development certificates and uploaded spreadsheets.

### 5.3 Proposed module ownership and handoffs

The names below are feature folders under `backend/src/modules/`. An owning module exposes an operation for another module to call. For example, verification requests a correction from students so the submit lock, original values and correction history have one consistent implementation.

| Module | Owns | Handoff |
| :--- | --- | --- |
| auth | Login integration, session creation, lookup and revocation | Resolves an account for each protected request. Uses users for current account state. |
| users | Accounts, roles, permissions and assignments | Supplies the caller's grants. The feature checks those grants against the actual target record. |
| students | Season submissions, academic records, document associations and authorized corrections | Supplies the original submission to verification and the appropriate academic record for eligibility. |
| verification | Evidence review, discrepancies, verification decisions and faculty overrides | Associates each decision with the reviewed academic values. Supplies their verification status to eligibility. |
| companies | Companies, recruiter associations, private contacts and approved sharing scope | Supplies student-safe company information to drives. Restricts operational contact details to authorized callers. |
| drives | Job details, compensation units, criteria, deadlines, publication and the drive's round plan | Supplies published criteria to eligibility and the approved round plan to recruitment. |
| eligibility | Evaluation of drive criteria and applicable configured institutional rules | Reads verified academic facts and returns a decision with reasons to applications and the student dashboard. |
| applications | Submissions, withdrawals, application status and applicant lists | Rechecks eligibility before accepting an application. Supplies the drive's applicants to recruitment. |
| recruitment | Round progression, import previews, confirmed results, stage history and offers | Matches only within the selected drive. Makes committed outcomes available to notifications and analytics. |
| notifications | In-app notices, email delivery and delivery history | Receives the event and authorized recipients from the owning feature. Builds audience-specific messages. |
| analytics | Placement counts, compensation summaries and scoped reports | Reads committed records under the approved reporting definitions. |
| audit | Append-only history of sensitive changes and restricted audit inspection | Records actor, action, target, time and reason with the relevant before/after values. Protects academic details in audit views and keeps document contents and credentials out of ordinary logs. |

#### Module Interaction Rules (`PROPOSED`)
1. **Single Owner per Table Group:** Only a module's own repository may write to its tables. Other modules must call its exported service functions (for example, `verification` invokes `students` for authorized corrections so locking and original values cannot be bypassed).
2. **Acyclic Dependency Direction:** Domain modules flow cleanly in one direction (`companies` -> `drives` -> `eligibility` -> `applications` -> `recruitment` -> `analytics`). Lower-level modules never import higher-level ones.
3. **Cross-Cutting Utilities (`audit` and `notifications`):** `audit` participates inside the same database transaction as sensitive writes so a correction or override is never saved without an audit entry. `notifications` runs after the transaction commits so an email server delay or failure never rolls back a saved placement decision.

### 5.4 Role and data boundaries

| Role | Permitted use and boundary (§3) |
| --- | --- |
| Student | Submits the §1.4 form and views their own profile, verification, eligibility reasons, applications, rounds and notices. A submitted profile is read-only to the student. A request for a peer's profile, result or certificate is denied. |
| T&P Coordinator | Runs assigned drives, publishes approved material, exports authorized applicant fields and imports results. Drive operations alone confer no academic correction or certificate-review authority. |
| Senior T&P Coordinator | Reviews private evidence for authorized student records, verifies or flags academic claims and makes authorized, audited corrections. |
| Faculty Coordinator / T&P Officer | Reviews verification, records reasons for overrides, oversees approvals and accesses reports within the permitted scope. Mandatory sign-off triggers are pending under Q05. |
| Recruiter / HR | When access is approved, proposes company or drive details and submits results for T&P review within the explicitly shared scope. Private student academic documents are excluded. |
| Super Admin | Manages accounts, roles, settings, platform health and authorized audit inspection. Academic verification or recruitment operations require a separately assigned operational role. |

For all student-facing paths, including API responses, attachments shared with students, exports and notifications, the backend excludes confidential recruiter names, direct emails and phone numbers. Staff and recruiter exports contain only fields authorized for the recipient and drive. PwD status, personal details, academic evidence and correction history require purpose-specific access. A permission to view a dashboard or an audit summary cannot by itself authorize access to an underlying certificate. Conditional assignments, disclosures and field sharing remain PENDING CONFIRMATION (Q13–Q16, Q23). The draft exception in §1.2 grants no disclosure authority.

### 5.5 Workflow traces

**1. Registration, submission lock, verification and correction (§1.4 and §2.2 steps 1–3)**

1. A student submits the exact 20 fields in §1.4 and a private bonafide certificate. The backend validates the submission and binds the evidence to the student's record. Successful submission preserves the original values and locks the entire profile for that student.
2. An authorized reviewer requests that specific certificate and manually checks two claims: the cumulative CGPA and whether any backlog is active. Matching evidence can proceed through the authorized verification workflow. A discrepancy is flagged. The certificate does not establish personal details or a numeric backlog count.
3. Authorized staff can record a correction with the field, original and corrected values, actor, time and reason. The change and its audit record commit together. Verification reviews the corrected academic values before final eligibility uses them. Faculty overrides require a recorded reason. The student can see their own review status.
4. Eligibility stays pending verification while the relevant evidence is unresolved. Later semesters can add academic records. The current fourth-semester form leaves the update source and effective date open (Q04).

**2. Drive, eligibility, application and recruitment rounds (§2.2 steps 4–12)**

1. T&P can record a company and create a drive from an emailed job description. Multiple recruiters and drives can belong to one company. Approved recruiter accounts may propose details. T&P publishes the criteria, deadlines, compensation and ordered rounds after the applicable approvals.
2. Eligibility reads the published criteria, verified academic facts and applicable confirmed policy. It returns eligible, ineligible with reasons, pending verification, or a policy block with an explanation. A criteria change triggers recalculation. Its effect on existing applicants depends on Q26.
3. On application, the backend rechecks identity, eligibility, policy and deadline. PostgreSQL enforces one application per student per drive even for simultaneous submissions. Applications records the outcome and history. Withdrawal follows the applicable confirmed policy (Q27).
4. T&P exports the approved applicant fields and manages the drive's configured shortlist, online assessment, interviews and final selection. Recruitment records each round's status separately from the overall application status. Students can follow their own schedules and progress.

**3. Emailed result sheet, matching, confirmation, notifications and reporting (§2.2 steps 9–14)**

1. An authorized T&P operator receives the recruiter's sheet outside the portal, selects the company, drive and round, and uploads it privately. The PMS records the operator and import context. This path works from company onboarding through final reporting with no recruiter account.
2. Recruitment maps columns and matches roll numbers against applicants for that drive. A preview shows matched, unmatched, duplicate and conflicting rows. Preview makes no placement-result changes. For example, a familiar roll number from a different drive cannot receive a result from this import.
3. On explicit confirmation, the backend checks the operator's permission again and verifies that the reviewed rows still correspond to the current applications and round. Record the authorized updates, stage history and import audit together. Repeating a confirmation must not count the same outcome twice. Rules for accepting valid rows from a mixed file or revising published outcomes remain open (Q29).
4. After commit, notifications sends in-app and email notices to the affected students, records delivery outcomes and excludes private HR details. An email delivery failure leaves the recorded selection intact. Analytics reads the committed outcomes for scoped dashboards and exports. Two qualifying offers to one synthetic student count as two offers and one distinct placed student. Monthly internship stipends and annual full-time CTC are reported separately. Q30 governs which outcomes qualify.

### 5.6 Dependencies on open decisions

All entries below are **PENDING CONFIRMATION** in §13. They identify where a future decision affects the architecture.

| Affected area | Decisions carried forward |
| --- | --- |
| Identity and academic review | Login and provisioning (Q02, Q11), season identity (Q12), correction channel and grants (Q03, Q14), faculty triggers (Q05), permission assignments (Q13), registration validation (Q18), certificate requirements (Q21) and the effect of re-verification on prior decisions (Q22). |
| Eligibility and applications | Later academic updates (Q04), authoritative backlog counts and other academic inputs (Q19, Q20), offer rules (Q06), sensitive attributes (Q25), drive identity (Q24), precision and criteria changes (Q26), and application or withdrawal deadlines (Q27). |
| Recruiter and recruitment operations | Recruiter rollout (Q08), confidential contact and data-sharing rules (Q15, Q16, Q23), workbook formats (Q07), round transitions (Q28), mixed or corrected imports (Q29), reporting definitions (Q30) and import task descriptions (Q33). |
| Deployment and privacy | Email service (Q09), hosting (Q10), retention and disposal (Q17), capacity and recovery (Q31), and institutional approvals (Q32). |

---

## 6. Database Planning (High-Level Design)

> **Note:** No database tables are created yet. This section describes the conceptual design for Stage 2 review.

### 6.1 Key Database Concepts Explained Simply
- **Entity (Table):** A collection of one type of thing (e.g., `students`, `companies`, `applications`).
- **Primary Key (`id`):** A unique ID number for every single row so two items never collide.
- **Foreign Key:** A link connecting one table to another (e.g., every `application` stores a `student_id` and a `drive_id`).
- **Normalization:** Splitting data cleanly across linked tables instead of putting everything in one giant table. For example, keeping `academic_records` separate from `students` lets us add Semester 5, 6, 7, and 8 grades without breaking existing rows.
- **Soft Delete (`deleted_at`):** Instead of permanently erasing important records (which destroys history), we mark them as archived/deleted with a timestamp.
- **Audit Log:** An append-only record stating *who* changed *what*, *when*, *old value*, *new value*, and *why*.

### 6.2 Core Entities and Relationships

1. **Identity & Access Control:**
   - `users`: Login email, password hash (if password auth used), account status, timestamps.
   - `roles`: Student, T&P Coordinator, Senior T&P Coordinator, Faculty Coordinator, Recruiter, Super Admin.
   - `permissions` & `role_permissions`: Fine-grained permissions (e.g., `company:create`, `student:verify`, `hr_contact:view`).
   - `user_roles`: Maps users to roles (with optional permission overrides).
2. **Student & Academic Records:**
   - `students`: Linked 1-to-1 to `users`. Stores institutional email, personal email, full name, roll number (unique), branch, DOB, gender, contact number, nationality, permanent address, Class 10/12 details, resume link, PwD status, verification status (`PENDING`, `VERIFIED`, `FLAGGED`, `REJECTED`), graduation year.
   - `academic_records`: Linked many-to-1 to `students`. Stores `academic_year`, `semester_number` (1..8+), `sgpa`, `cgpa`, `active_backlogs_count`, `is_current`, `verified_status`. *(Satisfies the requirement not to hardcode 4 semesters.)*
   - `student_documents`: Linked many-to-1 to `students`. Stores document type (`BONAFIDE`, `GRADE_CARD`, etc.), private storage path/key, file hash, mime type, uploaded timestamp.
   - `verification_records`: Tracks Senior Coordinator checks, discrepancy flags, additional document requests, and Faculty Coordinator approvals/rejections/overrides (with mandatory reason).
   - `profile_correction_logs`: Records authorized edits made by coordinators/faculty, including old/new values and whether re-verification was triggered.
3. **Companies, Recruiters & Drives:**
   - `companies`: Company name, website, industry, description, headquarters, logo path, approval status, previous history notes.
   - `recruiters`: Linked to `users` (optional—null if T&P manages the company without recruiter login). Stores HR name, direct email, phone, designation (**isolated from student queries**).
   - `company_recruiters`: Many-to-many link (one company can have multiple recruiters).
   - `job_postings` / `recruitment_drives`: Linked many-to-1 to `companies`. Stores title, description, location, job type (`INTERNSHIP`, `FULL_TIME`, `INTERN_PLUS_FTE`), compensation/stipend **with explicit unit/currency/type** (monthly stipend vs. annual CTC), open/deadline dates, approval status, publish status.
   - `eligibility_criteria`: Linked 1-to-1 (or structured rows) per `recruitment_drive`. Stores allowed branches, graduation years, minimum CGPA, max active backlogs, optional Class 10/12 minimums, additional rules.
   - `institute_policy_rules`: Configurable placeholder table for T&P rules (offer caps, dream rules, withdrawal rules) decoupled from company eligibility.
4. **Eligibility, Applications & Recruitment Lifecycle:**
   - `student_eligibility_results`: Caches/records evaluation per `(student_id, drive_id)`: status (`ELIGIBLE`, `INELIGIBLE`, `PENDING_VERIFICATION`, `BLOCKED_BY_POLICY`), exact list of reasons, snapshot timestamp & criteria version used.
   - `applications`: Unique on `(student_id, drive_id)`. Stores applied timestamp, withdrawal status/timestamp, current overall stage.
   - `recruitment_rounds`: Linked many-to-1 to `recruitment_drives`. Configurable sequence (`round_order`, `round_name`, `round_type` such as `SHORTLIST`, `OA`, `GD`, `TECH_INTERVIEW`, `HR_INTERVIEW`).
   - `application_round_results`: Tracks a student's status *within* a specific round (e.g., `SCHEDULED`, `APPEARED`, `QUALIFIED`, `NOT_QUALIFIED`) without mixing statuses from different stages.
   - `application_stage_history`: Immutable log of every status transition, who updated it, and whether it came from manual edit or bulk Excel upload.
   - `final_selections`: Linked to `application_id`, `student_id`, `drive_id`. Stores offer type, compensation amount/unit, offer status (`OFFERED`, `ACCEPTED`, `DECLINED`), enabling exact distinction between **unique students placed** and **total offers**.
5. **Operations, Notifications & Security:**
   - `bulk_upload_logs`: Stores uploaded Excel metadata, file reference, mapped columns, matched/unmatched/duplicate counts, and coordinator confirmation timestamp.
   - `notifications` & `notification_deliveries`: In-app notification text (sanitized of private HR info) + email delivery status (`PENDING`, `SENT`, `FAILED`).
   - `audit_logs`: Central immutable trail for logins, role changes, verification overrides, data corrections, and authorized disclosures.

### 6.3 High-Level Entity-Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ USER_ROLES : has
    ROLES ||--o{ USER_ROLES : assigned
    ROLES ||--o{ ROLE_PERMISSIONS : grants
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : included

    USERS ||--o| STUDENTS : "is a"
    STUDENTS ||--o{ ACADEMIC_RECORDS : "has semester records"
    STUDENTS ||--o{ STUDENT_DOCUMENTS : uploads
    STUDENTS ||--o{ VERIFICATION_RECORDS : undergoes
    STUDENTS ||--o{ PROFILE_CORRECTION_LOGS : tracks

    COMPANIES ||--o{ COMPANY_RECRUITERS : employs
    RECRUITERS ||--o{ COMPANY_RECRUITERS : represents
    USERS ||--o| RECRUITERS : "optional account"
    COMPANIES ||--o{ RECRUITMENT_DRIVES : hosts

    RECRUITMENT_DRIVES ||--|| ELIGIBILITY_CRITERIA : defines
    RECRUITMENT_DRIVES ||--o{ RECRUITMENT_ROUNDS : configures
    RECRUITMENT_DRIVES ||--o{ STUDENT_ELIGIBILITY_RESULTS : evaluates
    STUDENTS ||--o{ STUDENT_ELIGIBILITY_RESULTS : receives

    STUDENTS ||--o{ APPLICATIONS : submits
    RECRUITMENT_DRIVES ||--o{ APPLICATIONS : receives
    APPLICATIONS ||--o{ APPLICATION_ROUND_RESULTS : progresses_through
    RECRUITMENT_ROUNDS ||--o{ APPLICATION_ROUND_RESULTS : tracks
    APPLICATIONS ||--o{ APPLICATION_STAGE_HISTORY : logs
    APPLICATIONS ||--o| FINAL_SELECTIONS : results_in

    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ AUDIT_LOGS : performs
    RECRUITMENT_DRIVES ||--o{ BULK_UPLOAD_LOGS : records
```

---

## 7. Complete Development Roadmap (Stages 0–12)

> **Approach:** Every stage ends with testing and documentation updates before moving forward. No stage has artificial time deadlines; quality and understanding come first.

---

### Stage 0: Project Planning and Environment Setup
- **Stage Objective:** Align on requirements, stack, architecture, and development rules; set up Git, folder structure, and core documentation before writing application code.
- **Dependencies:** None (Starting point).
- **Detailed Tasks:**
  - `0.1` Understand and document project requirements from Master Instructions.
  - `0.2` Identify missing requirements and unanswered institutional questions.
  - `0.3` Finalize and approve the proposed technology stack (React, Tailwind, TypeScript/JS, Node/Express, PostgreSQL).
  - `0.4` Plan modular monolith system architecture and folder layout.
  - `0.5` Prepare root project folder structure (`frontend/`, `backend/`, `docs/`).
  - `0.6` Set up local development environment (Node.js, PostgreSQL, code editor extensions).
  - `0.7` Initialize Git repository, `.gitignore`, and link remote **public** GitHub repository (portfolio showcase; enforce strict no-secrets, synthetic-data-only, and non-endorsement checks before every commit/push).
  - `0.8` Create permanent project rules in `AGENTS.md`.
  - `0.9` Create baseline project documentation (`README.md`, `docs/PROJECT_BRIEF.md`, `docs/REQUIREMENTS.md`, `docs/ROADMAP.md`, `docs/ARCHITECTURE.md`, `docs/USER_ROLES_AND_PERMISSIONS.md`).
  - `0.10` Review and approve the development roadmap to begin Stage 1.
- **Expected Deliverables:** Approved `NIT_DELHI_PMS_DEVELOPMENT_PLAN.md`, initialized Git repo + `.gitignore` + public GitHub remote, `AGENTS.md`, `README.md` + baseline `docs/` files, working local Node.js (`v24.18.0`) & PostgreSQL (`19.0`) installation.
- **Technologies Involved:** Git, GitHub, Markdown, Node.js, PostgreSQL, VS Code / Antigravity.
- **Concepts to Learn:** Version control (commits, `.gitignore`), environment variables (`.env`), client-server architecture, modular monolith.
- **Testing Requirements:** Verify `node -v`, `npm -v`, `git status`, and PostgreSQL connection work cleanly; verify `.env` and dummy secrets are ignored by Git.
- **Completion Criteria:** Requirements, stack, architecture, and environment are verified and approved by you.

---

### Stage 1: UI/UX Design and Frontend Foundation
- **Stage Objective:** Build a clean, responsive, beginner-friendly frontend prototype with role-specific dashboard shells and reusable UI components using clearly marked dummy data.
- **Dependencies:** Stage 0 completed.
- **Detailed Tasks:**
  - `1.1` Design neutral, institution-appropriate UI wireframes/layouts (without unauthorized NIT Delhi logos).
  - `1.2` Initialize React + Tailwind CSS + TypeScript (`confirmed in §4.1`) app and set up typography, spacing, and color tokens.
  - `1.3` Build the main application layout shell (header, content container, footer).
  - `1.4` Build role-aware sidebar and top navigation bar.
  - `1.5` Design and build Login and Student/Recruiter Registration page layouts.
  - `1.6` Create separate dashboard layout shells for Student, T&P Coordinator, Senior Coordinator, Faculty Coordinator, Recruiter, and Super Admin.
  - `1.7` Build reusable UI components: form inputs, data tables, search/filter bars, status badges, empty states, and confirmation modals.
  - `1.8` Implement responsive layouts for desktop, tablet, and mobile screens.
  - `1.9` Test navigation flows, form validation states, and role-switcher prototype views using clearly labeled dummy data.
- **Expected Deliverables:** Runnable `frontend/` app with navigable screens for all 6 dashboards, reusable component library, and responsive layouts.
- **Technologies Involved:** React, Vite, Tailwind CSS, React Router, TypeScript (confirmed in `§4.1`).
- **Concepts to Learn:** Components, Props, State, Client-side Routing, Responsive Design (Flexbox/Grid).
- **Testing Requirements:** Manual browser testing across desktop & mobile widths; component render/smoke tests (e.g., Vitest + React Testing Library) verifying key routes render without errors.
- **Completion Criteria:** All key screens and navigation flows work smoothly as a frontend prototype with clearly labeled dummy data.
- **Approved UI/UX Design Baseline (Updated at Task `1.2` Closure & Task `1.6` Visual Acceptance):** Modern, light-themed SaaS interface (`#F8FAFC` auth/placeholder canvas, `#F1F5F9` dashboard workspace canvas adopted across all 6 roles in Task `1.6`, `#FFFFFF` cards, `#E2E8F0` borders) paired with a deep navy-blue sidebar (`#0F172A`, active `#1E3A8A`, muted `#94A3B8`), `64px` top header bar, restrained blue accents (`#2563EB`), `Inter` UI typography (including `Inter` Semibold `tabular-nums` KPI metric values adopted across all 6 dashboards in Task `1.6`), `JetBrains Mono` (`tabular-nums`) for technical/code/roll-number values, generous spacing, accessible contrast (`WCAG AA`), keyboard navigation, responsive desktop/tablet/mobile layouts, and plain-English user-facing labels (never exposing internal question IDs like `Q06` or `Q30` in ordinary student/coordinator screens, while keeping unresolved institutional policies `PENDING CONFIRMATION`). The Task `1.2` component showcase and Task `1.6` floating `DevPreviewPanel` remain strictly developer-facing and excluded from production builds.

---

### Stage 2: Backend and Database Foundation
- **Stage Objective:** Set up the Express backend, connect it to PostgreSQL, establish database migrations, and verify reliable frontend-to-backend API communication.
- **Dependencies:** Stage 0 completed (can overlap carefully after Stage 1 layouts are defined; per `AGENTS.md` Rule 6, execute one approved task at a time).
- **Detailed Tasks:**
  - `2.1` Initialize Node.js + Express + TypeScript (`confirmed in §4.1`) backend project with modular folder structure.
  - `2.2` Configure local PostgreSQL database and secure `.env` connection string.
  - `2.3` Design initial core database schema (Users, Roles, Audit baseline) in Prisma/migration tool.
  - `2.4` Establish frontend-backend communication (CORS configuration, API base client, health-check call).
  - `2.5` Implement standard REST API structure (`/api/v1/...`) and consistent JSON response format.
  - `2.6` Configure and run initial database migrations.
  - `2.7` Implement centralized input validation (Zod) and safe error-handling middleware (no stack-trace leaks).
  - `2.8` Write and run initial automated database & health-endpoint tests.
- **Expected Deliverables:** Running Express server connected to PostgreSQL, initial migration applied, `/api/v1/health` verified from frontend, `DATABASE_DESIGN.md` & `API_DOCUMENTATION.md` started.
- **Technologies Involved:** Node.js, Express.js, PostgreSQL, Prisma ORM, Zod, CORS, Supertest/Vitest.
- **Concepts to Learn:** REST APIs, HTTP methods (`GET`, `POST`, `PUT`, `PATCH`), Middleware, Database Migrations, JSON, CORS.
- **Testing Requirements:** Automated API test verifying `/api/v1/health` returns `200 OK` and confirms DB connectivity; validation test rejecting malformed JSON.
- **Completion Criteria:** Backend and PostgreSQL communicate reliably, migrations work, and frontend successfully fetches health/test data from backend.

---

### Stage 3: Authentication and Role-Based Access Control (RBAC)
- **Stage Objective:** Implement secure login, password hashing, session/token handling, and strict backend-enforced permissions for all 6 roles.
- **Dependencies:** Stage 2 completed; Role-Permission Matrix reviewed.
- **Detailed Tasks:**
  - `3.1` Finalize authentication approach (Email+Password vs. SSO—temporary Email+Password with Argon2id/bcrypt if SSO is pending).
  - `3.2` Implement user login, logout, and PostgreSQL-backed server-side session handling (`HttpOnly` cookie + CSRF protection per `§4.2`).
  - `3.3` Implement account management (create/activate/deactivate accounts by Super Admin, password reset flow).
  - `3.4` Seed and implement Roles & Permissions tables matching `USER_ROLES_AND_PERMISSIONS.md`.
  - `3.5` Build backend authorization middleware (`requireAuth`, `requirePermission(...)`) and protected frontend route guards.
  - `3.6` Implement Super Admin user & role management UI and APIs (plus audit logging for account/role changes).
  - `3.7` Write and execute security & access-restriction tests proving unauthorized API calls return `401`/`403`.
- **Expected Deliverables:** Working login/logout, seeded synthetic accounts for all 6 roles, backend RBAC middleware, Super Admin user-management console, `SECURITY.md` updated.
- **Technologies Involved:** PostgreSQL-backed server-side sessions (`HttpOnly` cookies + CSRF protection per `§4.2`), Express Middleware, PostgreSQL, and Argon2id/bcrypt (if password auth is confirmed under `Q02`).
- **Concepts to Learn:** Password hashing vs. encryption, Authentication vs. Authorization, RBAC, HTTP `401 Unauthorized` vs `403 Forbidden`, Cookies/JWTs.
- **Testing Requirements:** Automated tests verifying: valid login works, wrong password fails, expired/missing token returns `401`, Student hitting Coordinator/Admin API returns `403`.
- **Completion Criteria:** Every role accesses only permitted endpoints and screens; manual URL/API tampering is blocked by the backend.

---

### Stage 4: Student Registration and Verification
- **Stage Objective:** Enable students to self-register with personal/academic details and bonafide certificates, and enable Senior/Faculty Coordinators to verify, correct, and audit records.
- **Dependencies:** Stage 3 completed.
- **Detailed Tasks:**
  - `4.1` Build multi-section Student Registration form (Section 1: Personal, Section 2: Academic, Section 3: Resume/PwD/Bonafide Upload).
  - `4.2` Implement backend student profile creation with duplicate roll-number/email checks and synthetic data validation.
  - `4.3` Implement extensible `academic_records` storage supporting Semester 1–4 initially and future semester updates (5–8+).
  - `4.4` Implement secure private file upload for Bonafide Certificates & supporting grade cards (MIME type, size limit, private folder/storage, authenticated download endpoint).
  - `4.5` Build Student Profile Dashboard showing read-only submitted details, verification status badge, and discrepancy notices.
  - `4.6` Build Senior Coordinator Verification Queue & Document Inspector (side-by-side data vs. certificate viewer, Verify / Flag Discrepancy / Request Additional Document).
  - `4.7` Implement Faculty Coordinator Review Dashboard (approve, reject, or override verification with mandatory recorded reason).
  - `4.8` Implement authorized student-data correction workflow (only Senior/Faculty/authorized T&P can edit; triggers re-verification if critical academic fields change).
  - `4.9` Implement detailed audit logging (`profile_correction_logs` & `audit_logs`) and soft deletion.
  - `4.10` Test the full registration-to-verification workflow and data isolation between students.
- **Expected Deliverables:** Complete Student Registration + Verification + Correction modules, private document streaming endpoint, verification audit history.
- **Technologies Involved:** Multer (file upload handling), File magic-byte/MIME validation, PostgreSQL Transactions, React multi-step forms.
- **Concepts to Learn:** Database transactions, multipart form uploads, file security, soft deletes, immutable audit trails.
- **Testing Requirements:** Automated tests for valid/invalid registration, duplicate roll number rejection, student A blocked from viewing student B's profile or bonafide URL, student blocked from editing own profile, audit log created on coordinator edit/override.
- **Completion Criteria:** Student registers & uploads bonafide; Senior & Faculty Coordinators verify/override; permissions, document privacy, and audit trails pass all tests.

---

### Stage 5: Company and Recruiter Management
- **Stage Objective:** Implement the hybrid company model (T&P direct creation + optional recruiter registration approval), multiple recruiters/drives support, and strict recruiter contact privacy.
- **Dependencies:** Stage 3 completed (Stage 4 helpful for shared patterns).
- **Detailed Tasks:**
  - `5.1` Build T&P Company Creation & Management forms/APIs (company details, industry, history notes, logo).
  - `5.2` Build optional Recruiter Registration Request form & API (creates pending company/recruiter record).
  - `5.3` Implement Company & Recruiter Institutional Approval workflow (T&P / Faculty approval before activation).
  - `5.4` Support many-to-many Company–Recruiter associations (multiple recruiters per company).
  - `5.5` Build Company Profile Management page showing linked recruiters and associated recruitment drives.
  - `5.6` Implement strict Recruiter Privacy Data Transfer Objects (DTOs) / API serializers ensuring HR names, emails, and phones are stripped from all student-accessible endpoints.
  - `5.7` Build Company Management Dashboard for T&P and approved Recruiters.
- **Expected Deliverables:** Hybrid Company & Recruiter module, approval queue, privacy-enforced API responses.
- **Technologies Involved:** Express DTO/Serializer patterns, PostgreSQL foreign keys & join tables.
- **Concepts to Learn:** Many-to-many database relationships, DTOs (Data Transfer Objects) for hiding sensitive fields.
- **Testing Requirements:** Tests verifying T&P can create companies without recruiter login, pending recruiter cannot publish until approved, multiple recruiters attach to one company, and Student API responses contain zero HR contact fields.
- **Completion Criteria:** Authorized users manage companies & recruiters; confidential recruiter contact information is proven inaccessible to students.

---

### Stage 6: Job Announcements and Automatic Eligibility Engine
- **Stage Objective:** Enable creation/approval of recruitment drives with per-drive criteria and build an accurate, explainable Eligibility Engine grounded on verified student records.
- **Dependencies:** Stage 4 (verified student data) and Stage 5 (companies) completed.
- **Detailed Tasks:**
  - `6.1` Build Recruitment Drive & Job Posting creation workflow (supporting both T&P entry and optional Recruiter draft submission).
  - `6.2` Build Job Description & Compensation management (explicitly separating Internship Stipend vs. Full-Time CTC).
  - `6.3` Implement per-drive configurable Eligibility Criteria builder (branches, graduation year, min CGPA, max backlogs, optional 10th/12th rules).
  - `6.4` Build the Automatic Eligibility Engine evaluating criteria against **verified** `students` & `academic_records` (plus placeholder hook for configurable `institute_policy_rules`).
  - `6.5` Store and display eligibility status (`ELIGIBLE`, `INELIGIBLE`, `PENDING_VERIFICATION`, `BLOCKED_BY_POLICY`) on the student dashboard.
  - `6.6` Generate and display clear, human-readable ineligibility reasons (e.g., "Minimum CGPA 7.0 required; your verified CGPA is 6.8").
  - `6.7` Implement T&P Review & Faculty Approval gate (where required) before publishing a drive.
  - `6.8` Implement drive publishing and criteria-change recalculation triggers.
  - `6.9` Thoroughly test eligibility engine against diverse synthetic student datasets (edge cases: exact boundary CGPA, unverified student, 0 vs 1 backlog).
- **Expected Deliverables:** Recruitment Drive module, Configurable Eligibility Engine, Student "Eligible Opportunities" & "All Announcements" views.
- **Technologies Involved:** Pure TypeScript rule engine + PostgreSQL queries + unit/integration test suites.
- **Concepts to Learn:** Pure business logic functions, edge-case testing, decoupling business rules (company criteria vs. institute policy).
- **Testing Requirements:** Comprehensive unit & integration tests covering boundary CGPAs, branch matching, active backlogs, unverified students safely marked `PENDING_VERIFICATION` (not silently `INELIGIBLE`), and recalculation when criteria change.
- **Completion Criteria:** Approved drives publish cleanly and calculate explainable eligibility accurately from verified academic data.

---

### Stage 7: Student Applications
- **Stage Objective:** Allow eligible students to view details, apply once per drive, withdraw only if policy permits, and track application status accurately.
- **Dependencies:** Stage 6 completed.
- **Detailed Tasks:**
  - `7.1` Build Student "Eligible Opportunities" and "All Drives" pages with clear eligibility status filters.
  - `7.2` Build Job Details page (ensuring zero private HR contact info is rendered).
  - `7.3` Implement Application Submission API enforcing eligibility, deadline, and institute-policy checks on the backend.
  - `7.4` Enforce database unique constraint `(student_id, drive_id)` to prevent duplicate applications even on double-clicks.
  - `7.5` Implement configurable Withdrawal functionality (enabled/disabled per institutional policy & deadline).
  - `7.6` Store application submission timestamps and initial `application_stage_history` entry.
  - `7.7` Build Student "My Applications" tracking page showing distinct statuses (Eligible Not Applied, Submitted, Withdrawn, Under Review, Shortlisted, Not Shortlisted).
  - `7.8` Test all application rules and edge cases.
- **Expected Deliverables:** Complete Student Application workflow and status tracker.
- **Technologies Involved:** PostgreSQL Unique Constraints, Express validation, React state updates.
- **Concepts to Learn:** Race conditions & database unique constraints, backend-enforced business rules, state transitions.
- **Testing Requirements:** Tests verifying eligible student applies once, second attempt fails gracefully, ineligible or past-deadline student gets `403`/`400` even via direct API call, and withdrawal obeys policy config.
- **Completion Criteria:** Students apply to eligible drives, duplicate/unauthorized applications are blocked, and statuses track accurately.

---

### Stage 8: Shortlisting and Recruitment Management
- **Stage Objective:** Support configurable multi-round recruitment per drive and safe bulk Excel export/import (with column mapping, preview, and confirmation).
- **Dependencies:** Stage 7 completed.
- **Detailed Tasks:**
  - `8.1` Build Coordinator Applicant Management Dashboard per recruitment drive.
  - `8.2` Implement clean Applicant List Excel Export (strictly excluding private HR contacts & unauthorized student docs).
  - `8.3` Build Configurable Recruitment Rounds manager per drive (e.g., Shortlist -> OA -> GD -> Tech 1 -> Tech 2 -> HR -> Final) and shortlist/result upload intake prerequisites.
  - `8.4` Build Excel Shortlist/Result Upload parser with dynamic column-mapping UI (handling varying recruiter column headers), row validation, and Roll-Number Matching engine (detecting matched, duplicate, and unmatched rows).
  - `8.5` Implement mandatory Excel Upload Preview & Confirm step with error handling and controlled, explicitly confirmed application of results (never silently overwrites).
  - `8.6` Implement Shortlist & OA Result status updates (keeping stage statuses cleanly separated).
  - `8.7` Implement Multiple Interview Round tracking and result updates.
  - `8.8` Implement Final Selection recording (`final_selections` with offer details, stipend/CTC units).
  - `8.9` Build Recruitment Stage History timeline (students see only their own timeline; coordinators see drive-wide progress).
  - `8.10` Run end-to-end tests across multi-round recruitment and malformed Excel edge cases.
- **Expected Deliverables:** Configurable Rounds engine, Excel Import/Export with Preview & Roll-Number Matching, Final Selection tracker, `bulk_upload_logs`.
- **Technologies Involved:** ExcelJS / SheetJS, PostgreSQL transactions, file validation.
- **Concepts to Learn:** Streaming/parsing spreadsheets safely, atomic transactions (all-or-nothing bulk updates), state machines.
- **Testing Requirements:** Tests with valid Excel, mismatched column names, unknown roll numbers, duplicate roll numbers, wrong file types (`.exe` renamed to `.xlsx`), and student isolation on results.
- **Completion Criteria:** T&P can run an entire multi-round drive end-to-end including safe Excel bulk uploads and accurate final selections.

---

### Stage 9: Notifications and Communication
- **Stage Objective:** Deliver timely, accurate in-app and email notifications for every placement event without leaking confidential information.
- **Dependencies:** Stages 4–8 (or wired progressively as events occur).
- **Detailed Tasks:**
  - `9.1` Build centralized Notifications table, API, and Student Dashboard notification bell/feed.
  - `9.2` Implement T&P General Placement Announcements & broadcast notifications.
  - `9.3` Trigger notifications on New Job Announcements and Eligibility Updates.
  - `9.4` Trigger notifications on Application Submission and Application Status Changes.
  - `9.5` Trigger notifications on Shortlisting, OA Schedules/Results, and Interview Schedules.
  - `9.6` Trigger notifications on Final Selection results.
  - `9.7` Integrate Email Notification service (queue/async sending with delivery status tracking in `notification_deliveries`).
  - `9.8` Build Notification History view and test sanitization (ensuring no private HR emails/phones appear in alerts).
- **Expected Deliverables:** In-app notification center, email dispatch module, delivery log table.
- **Technologies Involved:** Nodemailer / Email Provider SDK, Async job queue or safe background worker.
- **Concepts to Learn:** Event-driven notifications, asynchronous processing (don't block API responses waiting for email servers), template sanitization.
- **Testing Requirements:** Tests confirming notifications reach only targeted/affected students, email failures are logged without crashing the main request, and zero HR private contacts appear in payloads.
- **Completion Criteria:** All placement milestones generate accurate in-app and email notifications safely.

---

### Stage 10: Placement Analytics and Reports
- **Stage Objective:** Provide accurate, filterable placement statistics and Excel reports for T&P and Faculty Coordinators, cleanly separating unique placed students from total offers.
- **Dependencies:** Stages 4, 6, 7, 8 completed.
- **Detailed Tasks:**
  - `10.1` Design and build Analytics Dashboard layout for T&P and Faculty Coordinators.
  - `10.2` Implement Registration & Verification statistics (total registered, verified, pending, flagged).
  - `10.3` Implement Eligibility & Application funnel statistics.
  - `10.4` Implement Placement & Offer metrics strictly distinguishing **Unique Students Placed** vs. **Total Offers** vs. **Not Yet Placed**.
  - `10.5` Implement Branch-wise and Academic Year / Season filtered breakdowns.
  - `10.6` Implement Company-wise and Role-wise recruitment statistics.
  - `10.7` Implement Compensation statistics (Highest, Average, Median) strictly separating **Internship Monthly Stipend** from **Full-Time Annual CTC**.
  - `10.8` Implement multi-sheet Placement Report Excel export and verify calculations against synthetic test datasets.
- **Expected Deliverables:** Filterable Analytics Dashboard, accurate SQL aggregation queries, downloadable Excel placement reports.
- **Technologies Involved:** PostgreSQL aggregate queries (`COUNT(DISTINCT ...)`, `PERCENTILE_CONT` for median), Charting library (e.g., Recharts), ExcelJS.
- **Concepts to Learn:** SQL aggregations, `COUNT(DISTINCT)`, median vs. average calculations, avoiding unit-mixing bugs.
- **Testing Requirements:** Automated tests with known synthetic data (e.g., 1 student with 2 offers -> Unique Placed = 1, Total Offers = 2; 1 internship stipend + 1 FTE CTC -> never averaged together).
- **Completion Criteria:** Analytics match manual ground-truth calculations 100% across all filters and exports.

---

### Stage 11: Security, Quality Assurance and Testing
- **Stage Objective:** Conduct a rigorous security audit, privacy verification, vulnerability testing, and full end-to-end regression suite across the entire PMS.
- **Dependencies:** Stages 1–10 completed.
- **Detailed Tasks:**
  - `11.1` Audit every backend route for authentication & RBAC permission checks.
  - `11.2` Audit all APIs, notifications, and exports for student data isolation and recruiter HR contact privacy.
  - `11.3` Verify functional coverage across all major modules.
  - `11.4` Perform negative testing (invalid, missing, oversized, SQL-like, XSS-like inputs).
  - `11.5` Test file upload security (spoofed extensions, oversized files, path traversal attempts, unauthorized document access).
  - `11.6` Test horizontal & vertical privilege escalation (Student A -> Student B; Student -> Coordinator).
  - `11.7` Stress-test bulk Excel upload/export with large synthetic batches and malformed files.
  - `11.8` Review OWASP Top 10 protections (SQLi, XSS, CSRF, broken access control, security headers via Helmet, rate limiting).
  - `11.9` Fix all identified bugs and security gaps.
  - `11.10` Test PostgreSQL backup and restore procedure.
  - `11.11` Execute complete end-to-end (E2E) recruitment lifecycle test suite.
- **Expected Deliverables:** Security audit checklist signed off, automated E2E test suite passing, verified DB backup/restore runbook, updated `SECURITY.md` & `TESTING.md`.
- **Technologies Involved:** Playwright/Cypress (E2E), Vitest/Jest, Supertest, Helmet, `express-rate-limit`, `pg_dump` / `pg_restore`.
- **Concepts to Learn:** OWASP Top 10 basics, Horizontal vs. Vertical Privilege Escalation, Rate Limiting, Database Backups.
- **Testing Requirements:** Full automated unit + integration + security + E2E suite passing with zero critical/high defects.
- **Completion Criteria:** Application passes all functional, security, privacy, and recovery tests with documented evidence.

---

### Stage 12: Deployment and Institutional Launch
- **Stage Objective:** Evaluate hosting options with NIT Delhi requirements, deploy securely with HTTPS and private storage, verify production permissions, and prepare controlled institutional evaluation.
- **Dependencies:** Stage 11 completed + Institutional IT/Privacy/Hosting approvals.
- **Detailed Tasks:**
  - `12.1` Evaluate deployment & hosting options against NIT Delhi IT policy and budget.
  - `12.2` Configure production frontend build and environment settings.
  - `12.3` Configure production backend server, process manager, and environment secrets.
  - `12.4` Provision secure production PostgreSQL database with SSL and restricted network access.
  - `12.5` Configure domain/subdomain and HTTPS (TLS certificates).
  - `12.6` Configure secure private cloud/institutional file storage for documents.
  - `12.7` Configure automated daily database backups, error logging, and uptime monitoring.
  - `12.8` Verify production RBAC permissions, seed initial Super Admin safely, remove all synthetic test data.
  - `12.9` Perform live smoke testing on production environment.
  - `12.10` Prepare institutional demonstration & user guide for T&P Cell and Faculty Coordinators.
  - `12.11` Plan controlled pilot rollout (e.g., small batch/mock drive before full batch launch) subject to NIT Delhi approval.
- **Expected Deliverables:** Live, HTTPS-secured staging/production deployment, backup/monitoring active, institutional demo deck & user manuals.
- **Technologies Involved:** HTTPS/TLS, Reverse Proxy (Nginx/Cloud), Managed PostgreSQL, Private Object Storage, Monitoring tools.
- **Concepts to Learn:** Production vs. Development environments, HTTPS/SSL, Reverse Proxies, Automated Backups, Pilot Rollouts.
- **Testing Requirements:** Production smoke tests (auth, RBAC denial, document privacy, DB backup verify) using test accounts before real onboarding.
- **Completion Criteria:** System is securely deployed, monitored, backed up, documented, and ready for controlled NIT Delhi institutional evaluation.

---

## 8. Task-Based Development Method (Working with Antigravity & Codex)

We will build this project **one small task at a time** so you understand every part and nothing breaks silently.

### The 8-Step Task Cycle
1. **Understand the Task:** Read the task's goal, why it matters, and what concepts are involved before writing code.
2. **Prepare a Detailed Codex Prompt:** Define the exact task number (e.g., `Task 2.3`), files allowed to change, expected behavior, and things **not** to touch.
3. **Review the Proposed Implementation:** Ask the AI to explain its plan (files, database changes, assumptions) *before* editing code.
4. **Implement the Approved Task:** Apply changes strictly within the approved task scope.
5. **Run Tests:** Execute automated tests and manually verify in the browser/API client. Never trust code that wasn't run.
6. **Review the Result:** Walk through what changed, why it works, and what you learned.
7. **Update Documentation:** Update relevant files (`API_DOCUMENTATION.md`, `DATABASE_DESIGN.md`, `DEVELOPMENT_LOG.md`, etc.) to match reality.
8. **Mark the Task Complete:** Update the checklist in Section 14 to `COMPLETED` and commit a clean milestone in Git.

### Reusable Codex Prompt Template for Future Tasks
```text
We are working on the NIT Delhi Placement Management System.
Current Task: [Stage X, Task X.Y — Task Name]

Rules:
1. Read AGENTS.md and NIT_DELHI_PMS_DEVELOPMENT_PLAN.md first.
2. Only implement Task X.Y. Do not jump ahead to future tasks.
3. Explain the plan and technical concepts simply before modifying files.
4. After my approval, implement the changes, write and run tests, and summarize what to verify.
```

---

## 9. Documentation Plan

These 12 documents will be created and updated progressively across the project (do **not** create them yet in this planning step):

| Document | Purpose | When Created / Updated |
| :--- | :--- | :--- |
| `README.md` | Project overview, tech stack summary, local setup & run commands. | Stage 0, updated each stage |
| `AGENTS.md` | Permanent rules for AI assistants (coding standards, security rules, task workflow). | Stage 0 |
| `PROJECT_BRIEF.md` | High-level vision, stakeholders, and institutional scope for non-technical readers. | Stage 0 |
| `REQUIREMENTS.md` | Detailed Confirmed, Proposed, and Pending requirements log. | Stage 0, updated on decisions |
| `ROADMAP.md` | Milestone tracker synced with Stage 0–12 progress. | Stage 0, updated per task |
| `ARCHITECTURE.md` | System diagrams, module boundaries, data flow, and folder explanations. | Stage 0 & 2, updated on changes |
| `DATABASE_DESIGN.md` | Full schema documentation, table relationships, constraints, and ER diagrams. | Stage 2, updated per schema change |
| `API_DOCUMENTATION.md` | Endpoint list, request/response formats, error codes, and required permissions. | Stage 2–10 |
| `USER_ROLES_AND_PERMISSIONS.md` | Authoritative RBAC matrix and policy rules. | Stage 0 & 3 |
| `SECURITY.md` | Threat model, auth design, file privacy, secrets policy, and audit log rules. | Stage 3 & 11 |
| `TESTING.md` | Test strategy, how to run suites, and test coverage checklist. | Stage 2–11 |
| `DEVELOPMENT_LOG.md` | Chronological journal of tasks completed, decisions made, and lessons learned. | Every completed task |

---

## 10. Security and Privacy Plan

| Area | Protection Mechanism |
| :--- | :--- |
| **Student Data Isolation** | Every student endpoint checks `req.user.id === requestedStudentId` (unless caller has verified Coordinator/Faculty/Admin permission). Students can never list or fetch peer records. |
| **Academic Document Privacy** | Bonafide certificates and grade cards are stored in a **private non-web-accessible directory/bucket** (never `/public`). Uploads validate real MIME type + file size + sanitized filenames. Downloads stream through an authenticated backend route that verifies role/ownership. |
| **Recruiter Contact Protection** | Recruiter HR names, direct emails, and phones live in a separate `recruiters` table and are excluded at the database query / DTO serializer level from student APIs, public drive listings, notifications, and student exports. |
| **Authentication & Passwords** | Passwords hashed with **Argon2id** (or **bcrypt**) — never stored in plain text. Sessions use short-lived tokens / `HttpOnly`, `Secure`, `SameSite` cookies. Brute-force protection via login rate limiting. |
| **Backend RBAC Enforcement** | Every API route declares required permissions; UI hiding is strictly cosmetic convenience, never the security boundary. |
| **Input & Vulnerability Defense** | Schema validation (Zod) on all inputs; parameterized queries (Prisma/ORM) to stop SQL injection; React escaping + CSP headers against XSS; `helmet` security headers; safe error messages without internal stack traces. |
| **Secrets & Git Safety** | All API keys, DB passwords, and JWT secrets live in `.env` (listed in `.gitignore`). Never committed to GitHub. |
| **Synthetic Data & Compliance** | Only fake/synthetic student records during dev & testing. Legal compliance (Indian DPDP Act / institutional IT & privacy policies) must be reviewed with NIT Delhi authorities prior to real student onboarding. |
| **Auditability & Backups** | Immutable `audit_logs` for data edits, verification overrides, and role changes; soft-delete for core entities; encrypted automated DB backups tested via restore drills. |

---

## 11. Testing Strategy

Testing is mandatory for every stage—no task is marked `COMPLETED` without passing checks.

1. **Unit Tests (Testing small functions in isolation):**
   - Eligibility Engine rules (CGPA boundary `7.0` vs `6.99`, backlogs, branch filter, unverified student state).
   - Compensation unit calculators (monthly stipend vs. annual CTC separation).
   - Excel column mapper and roll-number matcher.
2. **Integration & API Tests (Testing backend routes + real test PostgreSQL database):**
   - Student registration validation, duplicate roll number rejection.
   - Application uniqueness & withdrawal rules.
   - Multi-round status history transitions.
   - Analytics counts (`unique placed` vs `total offers`).
3. **Security & Authorization Tests (Testing what users must NOT be able to do):**
   - Student attempting to edit own CGPA directly -> `403 Forbidden`.
   - Student requesting another student's profile or bonafide file -> `403 Forbidden`.
   - Student inspecting drive details API -> zero HR contact fields present.
   - Recruiter/Coordinator calling Super Admin routes -> `403 Forbidden`.
   - Malicious file upload (invalid extension/MIME/oversize) -> `400 Bad Request`.
4. **End-to-End (E2E) Browser Tests (Stage 11):**
   - Full lifecycle simulation using synthetic accounts: Student registers -> Senior Coord verifies -> Faculty approves -> T&P creates company & drive -> Student applies -> T&P exports applicants -> Uploads shortlist/OA/interview/final Excel -> Notifications sent -> Analytics reflects exact numbers.

---

## 12. Project Risks and Mitigation

| Risk | Category | Impact | Mitigation Strategy |
| :--- | :--- | :--- | :--- |
| **Scope Creep / Trying to build everything at once** | Operational | Confusion, unfinished code, bugs. | Strictly follow the 13-stage, 1-task-at-a-time workflow; never skip ahead. |
| **Exposing HR contact details or student certificates** | Security / Privacy | Major institutional trust & privacy breach. | Private storage + authenticated file streaming + DTO stripping + automated security tests in CI. |
| **Unconfirmed NIT Delhi placement rules hardcoded** | Functional | System rejects valid applications or allows policy violations. | Decouple `eligibility_criteria` from configurable `institute_policy_rules`; wait for T&P confirmation. |
| **Messy / inconsistent recruiter Excel files** | Data | Failed uploads or wrong students marked shortlisted. | Dynamic column mapping + duplicate/unmatched detection + mandatory Preview & Confirm screen. |
| **Hardcoding 4 semesters or rigid rounds** | Architecture | Database rewrite required later in placement season. | Normalized `academic_records` (by semester) and `recruitment_rounds` (per drive) from Stage 2/4/6. |
| **Beginner overwhelm with full-stack concepts** | Learning | Getting stuck or blindly accepting broken code. | Explain every concept first, keep modular monolith simple, maintain `DEVELOPMENT_LOG.md`. |
| **Real student data accidentally committed to GitHub** | Security / Legal | Severe data leak. | Strict `.gitignore`, synthetic-only test seeds, pre-commit review habit. |

---

## 13. Pending Decisions (Prioritized for Your Input / T&P Confirmation)

This Task 0.2 register identifies the next decision needed for each affected task. The named decision-maker leads the answer and may need evidence or approval from others. Priorities group questions by their first dependency. The task number at the start of each dependency cell is the review point. The roadmap supplies the sequence for these milestones. Each group is ordered by its earliest affected task.

Question IDs preserve references to the original ten §13 items, shown here as 01–10. The withdrawal and sensitive-attribute parts of item 6 are tracked in 27 and 25. The retention part of item 10 is tracked in 17. Each row records an open question. Existing classifications and the owner-approved boundaries in §§1.4–1.5 govern until an authorized decision is recorded.

### P1 — Design, identity, and permission decisions

| ID | Question | Source | Responsible decision-maker | Affected task and decision dependency | Priority | Current status |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | Which proposed frontend, backend, database, migration and validation tools does the owner approve for the modular monolith? | §4.1, §5.1 | Project Owner | 0.3 · at stack selection, before project setup | P1 | CONFIRMED — core stack (§4.1). Prisma and stage-specific validation tooling are PROPOSED. |
| 33 | Which task descriptions should be aligned at roadmap review? Section 7 assigns the import parser to 8.4 and roll-number matching to 8.5, while §14 assigns matching to 8.4. | §7, §14 | Project Owner | 0.10 · before roadmap sign-off, affects 8.4 and 8.5 | P1 | CONFIRMED — Task 8.3 retains configurable rounds & upload intake; 8.4 covers Excel parsing, validation & roll-number matching; 8.5 covers preview, error handling & controlled application of results. |
| 02 | Which login methods can IT support for institutional users and, if enabled, external recruiters? Which domains, identity claims and recovery methods can the PMS rely on? | §4.1, §6.2, §10 | Institutional IT | 1.5 · before specifying login screens, finalize in 3.1 | P1 | PENDING CONFIRMATION |
| 08 | When should external recruiter access open? Who approves the rollout and verifies the recruiter represents the company before activation? T&P must be able to operate every drive independently. | §1.2, §2.2, §3.3 | T&P Cell | 1.5 · before scoping recruiter registration, affects 5.2 and 5.3 | P1 | PENDING CONFIRMATION |
| 03 | How should a student submit a correction request after the profile locks, and how will the student learn its disposition? | §1.4, §3.3 | T&P Cell | 1.6 · before specifying the student dashboard, implement in 4.8 | P1 | PENDING CONFIRMATION |
| 11 | How is each institutional identity linked to the correct roll number or staff account? Who may create, activate, recover or deactivate accounts, including the first Super Admin? | §1.4, §3.3, §6.2 | Institutional IT | 2.3 · before defining identity keys, affects 3.3 and 12.8 | P1 | PENDING CONFIRMATION |
| 12 | What defines a placement season and its eligible cohort? How is a returning student's new season registration linked to the same unique roll number and prior submission? | §1.4, §1.5, §6.2 | T&P Cell | 2.3 · before settling student and season identities | P1 | PENDING CONFIRMATION |
| 17 | How long may submissions, certificates, source spreadsheets, offers, audit history and backup copies be kept? Who authorizes archival or deletion while preserving required correction history? | §1.4, §6.2, §10 | Institutional IT | 2.3 · before defining record lifecycles, affects 11.10 and 12.7 | P1 | PENDING CONFIRMATION |
| 05 | Which verifications, overrides, new companies and drives require faculty sign-off? Who can publish an approved drive or act while approval is pending? | §2.2, §3.3, §1.5 | Faculty Coordinator | 3.4 · before granting approval permissions, affects 4.7, 5.3 and 6.7 | P1 | PENDING CONFIRMATION |
| 13 | Who grants or revokes roles and company, drive or season assignments? Which conditional profile, document, support and audit views does each role need, including users holding multiple roles? | §3.2, §3.3, §6.2, §10 | Faculty Coordinator | 3.4 · before granting scoped permissions | P1 | PENDING CONFIRMATION |
| 14 | Task 4.8 mentions authorized T&P editors and the matrix denies ordinary coordinators post-submission edits. Which staff assignments authorize each correction, and who independently reviews a correction or override when required? | §1.4, §3.3, §7 task 4.8 | Faculty Coordinator | 3.4 · before granting edit or review authority, affects 4.8 | P1 | PENDING CONFIRMATION |
| 15 | Who can view recruiter contacts for operations or support? How should the disclosure-exception wording in §1.2 be reconciled with the approved protection across all student-facing outputs? | §1.2, §1.5, §3.3, §10 | Faculty Coordinator | 3.4 · before configuring private-contact access, affects 5.6 | P1 | PENDING CONFIRMATION |
| 16 | For each student data category, who may collect, view and share it for which purpose, and what notice or institutional review is required before collection? Include resumes, results, sensitive fields, exports and audit history. | §1.4, §3.3, §10 | T&P Cell | 3.4 · before defining private-data permissions, affects 4.1 and 8.2 | P1 | PENDING CONFIRMATION |

### P2 — Registration, eligibility, and recruitment decisions

| ID | Question | Source | Responsible decision-maker | Affected task and decision dependency | Priority | Current status |
| --- | --- | --- | --- | --- | --- | --- |
| 18 | For the approved 20 fields, which entries may be blank, which formats and grading scales are accepted, and how should duplicate roll numbers or conflicting emails be resolved before submission? | §1.4, §6.2, §11 | T&P Cell | 4.1 · before form validation and duplicate checks in 4.2 | P2 | PENDING CONFIRMATION |
| 20 | Which official record supplies graduation year, and how should Class 10/12 scores on different board scales be verified and compared if a drive uses them? The bonafide check covers current CGPA and active backlog status only. | §1.4, §6.2, §7 task 6.3 | T&P Cell | 4.2 · before relying on these registration or derived values, affects 6.3 | P2 | PENDING CONFIRMATION |
| 04 | When are subsequent semester results available, from which authoritative source, and who submits and verifies each update? Which verified academic record and effective date apply to a particular drive? | §1.4, §6.2 | T&P Cell | 4.3 · before defining semester updates, affects 6.4 | P2 | PENDING CONFIRMATION |
| 19 | When a drive requires a numeric active backlog count or backlog history, which record supplies it, who verifies it, and what happens if the only evidence establishes yes/no? | §1.4, §6.2, §7 task 6.3 | T&P Cell | 4.3 · before representing verified backlog data, affects 6.4 | P2 | PENDING CONFIRMATION |
| 21 | Which certificate issuers, issue dates, file formats and size limits are acceptable? How should an authorized reviewer handle unreadable, incomplete, superseded or conflicting evidence, and who may submit a replacement? | §1.4, §3.3, §10 | T&P Cell | 4.4 · before accepting uploads, affects 4.6 and 4.8 | P2 | PENDING CONFIRMATION |
| 22 | Which changes invalidate an earlier verification, who rechecks the evidence, and how are students and drive staff informed if an application or shortlist already relied on the old value? | §1.4, §6.2, §7 task 6.8 | Faculty Coordinator | 4.6 · before specifying verification transitions, affects 4.8 and 6.8 | P2 | PENDING CONFIRMATION |
| 23 | Which applicant fields may T&P share with each company or drive, through which authorized recipient or channel, and when must access end? How are offline recruiter submissions attributed to the right company and drive? | §1.2, §1.5, §3.3, §6.2 | T&P Cell | 5.1 · before defining company and recruiter scope, affects 8.2 and 8.5 | P2 | PENDING CONFIRMATION |
| 24 | If one company hires for several roles, what defines a separate drive for the one-application rule, and how are separate deadlines, rounds and outcomes represented? | §1.5, §2.2, §6.2 | T&P Cell | 6.1 · before specifying drive creation, affects 7.4 | P2 | PENDING CONFIRMATION |
| 27 | Which time zone and cutoff govern submission and withdrawal? When is withdrawal permitted, what consequences apply, and can a withdrawn application be reinstated within the one-application rule? | §1.2, §1.5, §6.2 | T&P Cell | 6.1 · before setting drive deadlines, affects 7.3 and 7.5 | P2 | PENDING CONFIRMATION |
| 28 | Which round transitions and outcomes are allowed, including absence, rescheduling, skipped rounds and revised results? Who can change round order or release a result once students have progressed? | §2.2, §3.3, §6.2 | T&P Cell | 6.1 · before defining drive rounds, affects 8.3 and 8.9 | P2 | PENDING CONFIRMATION |
| 06 | Which approved institute rules govern multiple offers, tiers and internship-to-full-time conversions, and when does an offer start or stop restricting subsequent applications? Who authorizes exceptions or changes for a season? | §1.2, §1.5, §6.2 | T&P Cell | 6.3 · before configuring policy checks, affects 7.3 and 8.8 | P2 | PENDING CONFIRMATION |
| 25 | Is any use of gender or PwD status for a drive authorized, and who must approve the purpose and scope before a rule could use either field? | §1.4, §1.5, §3.3 | Faculty Coordinator | 6.3 · before enabling any sensitive-attribute criterion | P2 | PENDING CONFIRMATION |
| 26 | Which precision and comparison rules apply at a CGPA threshold? If criteria change after publication, which version applies to existing applicants, who approves the change, and how are affected students informed? | §1.5, §6.2, §11 | T&P Cell | 6.3 · before defining criteria, affects 6.4 and 6.8 | P2 | PENDING CONFIRMATION |
| 07 | Which synthetic workbook examples reproduce the headers, roll-number formats, result codes, sheets and required columns used for applicant exports and incoming results? | §2.2, §6.2, §12 | T&P Cell | 8.2 · before specifying export fields and import mapping in 8.4 | P2 | PENDING CONFIRMATION |
| 29 | After preview, which rows may be confirmed when some are invalid, unmatched or duplicated? How should staff handle a repeated file, a corrected result or a concurrent edit without applying an outcome twice? | §1.5, §6.2, §12 | T&P Cell | 8.4 · before specifying import behavior, affects 8.5 and 8.10 | P2 | PENDING CONFIRMATION |
| 31 | What peak registration or application volume, spreadsheet sizes, availability and recovery targets should testing and capacity planning use? | §1.1, §1.5, §10, §11 | Institutional IT | 8.4 · obtain batch limits for imports, then size tests in 11.7 and recovery in 11.10 | P2 | PENDING CONFIRMATION |
| 30 | Which offer states count a student as placed for a season, and how do declined or rescinded offers and internship conversions affect placement totals and compensation reports? | §1.5, §6.2, §11 | T&P Cell | 8.8 · before recording the outcomes needed by 10.4 and 10.7 | P2 | PENDING CONFIRMATION |

### P3 — Communication, operations, and launch decisions

| ID | Question | Source | Responsible decision-maker | Affected task and decision dependency | Priority | Current status |
| --- | --- | --- | --- | --- | --- | --- |
| 09 | Which approved sender, mail service and recipient addresses should deliver placement email, and who monitors failed deliveries or authorizes resending? | §1.5, §4.1, §6.2 | Institutional IT | 9.1 · before specifying delivery tracking, affects 9.7 and 9.8 | P3 | PENDING CONFIRMATION |
| 10 | Which hosting environment, budget, storage location and institutional infrastructure are available for deployment? | §4.1, §10, §7 task 12.1 | Institutional IT | 12.1 · before selecting deployment infrastructure | P3 | PENDING CONFIRMATION |
| 32 | Who must approve privacy readiness, use of institutional branding, real-data onboarding and the controlled pilot, and what evidence do they require? | Opening notice, §1.5, §10, §7 Stage 12 | Project Owner | 12.1 · identify approval dependencies before launch planning and 12.11 | P3 | PENDING CONFIRMATION |

**Related draft discrepancies.** Section 1.5 records the lifecycle numbering, email wording, sequential approval workflow and Git setup discrepancy. The owner-approved requirements for these subjects apply here.

---

## 14. Master Progress Tracking Checklist

**Allowed Statuses:** `NOT STARTED` | `IN PROGRESS` | `COMPLETED` | `BLOCKED`

### Stage 0: Project Planning and Environment Setup
| Task | Description | Status |
| :--- | :--- | :--- |
| `0.1` | Understand and document project requirements | COMPLETED |
| `0.2` | Identify missing requirements and unanswered questions | COMPLETED |
| `0.3` | Finalize the proposed technology stack | COMPLETED |
| `0.4` | Plan system architecture | COMPLETED |
| `0.5` | Prepare project folder structure | COMPLETED |
| `0.6` | Set up the development environment | COMPLETED |
| `0.7` | Initialize Git and GitHub | COMPLETED |
| `0.8` | Create permanent project instructions in `AGENTS.md` | COMPLETED |
| `0.9` | Create baseline project documentation | COMPLETED |
| `0.10` | Approve the development roadmap | COMPLETED |

### Stage 1: UI/UX Design and Frontend Foundation
| Task | Description | Status |
| :--- | :--- | :--- |
| `1.1` | Design the overall interface and wireframes | COMPLETED |
| `1.2` | Establish typography, spacing, and design components | COMPLETED |
| `1.3` | Build main application layout | COMPLETED |
| `1.4` | Build role-aware navigation and sidebar | COMPLETED |
| `1.5` | Design login and registration pages | COMPLETED |
| `1.6` | Create dashboard layouts for all 6 roles | COMPLETED |
| `1.7` | Create reusable forms, tables, buttons, and status indicators | COMPLETED |
| `1.8` | Implement responsive layouts | NOT STARTED |
| `1.9` | Test important navigation and interface flows (dummy data) | NOT STARTED |

### Stage 2: Backend and Database Foundation
| Task | Description | Status |
| :--- | :--- | :--- |
| `2.1` | Configure backend framework (Node.js + Express) | NOT STARTED |
| `2.2` | Configure PostgreSQL | NOT STARTED |
| `2.3` | Design initial database schema | NOT STARTED |
| `2.4` | Establish frontend-backend communication | NOT STARTED |
| `2.5` | Implement API structure | NOT STARTED |
| `2.6` | Configure database migrations | NOT STARTED |
| `2.7` | Implement basic validation and error handling | NOT STARTED |
| `2.8` | Test database operations and health endpoints | NOT STARTED |

### Stage 3: Authentication and Role-Based Access
| Task | Description | Status |
| :--- | :--- | :--- |
| `3.1` | Finalize authentication approach | NOT STARTED |
| `3.2` | Implement user login and session/token handling | NOT STARTED |
| `3.3` | Implement account management | NOT STARTED |
| `3.4` | Implement role-based permissions | NOT STARTED |
| `3.5` | Add protected pages and backend API guards | NOT STARTED |
| `3.6` | Implement administrative account controls & audit logging | NOT STARTED |
| `3.7` | Test access restrictions across all roles | NOT STARTED |

### Stage 4: Student Registration and Verification
| Task | Description | Status |
| :--- | :--- | :--- |
| `4.1` | Build multi-section student registration form | NOT STARTED |
| `4.2` | Implement student profile fields and validation | NOT STARTED |
| `4.3` | Implement extensible semester-wise academic information storage | NOT STARTED |
| `4.4` | Implement secure private bonafide certificate upload | NOT STARTED |
| `4.5` | Build student profile dashboard | NOT STARTED |
| `4.6` | Build Senior Coordinator verification dashboard | NOT STARTED |
| `4.7` | Implement Faculty review, approval, and override with reason | NOT STARTED |
| `4.8` | Implement authorized student-data corrections | NOT STARTED |
| `4.9` | Implement verification & correction audit logging | NOT STARTED |
| `4.10` | Test the full verification workflow and data isolation | NOT STARTED |

### Stage 5: Company and Recruiter Management
| Task | Description | Status |
| :--- | :--- | :--- |
| `5.1` | Build company creation by T&P | NOT STARTED |
| `5.2` | Build optional recruiter registration request flow | NOT STARTED |
| `5.3` | Implement company & recruiter institutional approval | NOT STARTED |
| `5.4` | Support multiple recruiters per company | NOT STARTED |
| `5.5` | Implement company profile management | NOT STARTED |
| `5.6` | Implement private recruiter contact information protection | NOT STARTED |
| `5.7` | Build company management dashboard | NOT STARTED |

### Stage 6: Job Announcements and Eligibility Engine
| Task | Description | Status |
| :--- | :--- | :--- |
| `6.1` | Build recruitment drive creation | NOT STARTED |
| `6.2` | Build job description and compensation management | NOT STARTED |
| `6.3` | Implement per-drive configurable eligibility criteria | NOT STARTED |
| `6.4` | Implement automatic eligibility checking engine | NOT STARTED |
| `6.5` | Display eligible, ineligible, and pending-verification states | NOT STARTED |
| `6.6` | Display clear reasons for ineligibility | NOT STARTED |
| `6.7` | Implement T&P review and faculty approval gate | NOT STARTED |
| `6.8` | Implement recruitment announcement publishing | NOT STARTED |
| `6.9` | Test eligibility engine against synthetic student records | NOT STARTED |

### Stage 7: Student Applications
| Task | Description | Status |
| :--- | :--- | :--- |
| `7.1` | Build eligible opportunities page | NOT STARTED |
| `7.2` | Build job details page (no HR contact exposure) | NOT STARTED |
| `7.3` | Implement application submission with backend checks | NOT STARTED |
| `7.4` | Prevent duplicate applications | NOT STARTED |
| `7.5` | Implement policy-controlled withdrawal functionality | NOT STARTED |
| `7.6` | Store application history and timestamps | NOT STARTED |
| `7.7` | Build student application tracking page | NOT STARTED |
| `7.8` | Test application workflows | NOT STARTED |

### Stage 8: Shortlisting and Recruitment Management
| Task | Description | Status |
| :--- | :--- | :--- |
| `8.1` | Build applicant management dashboard | NOT STARTED |
| `8.2` | Implement applicant Excel export | NOT STARTED |
| `8.3` | Implement configurable recruitment rounds and shortlist upload prerequisites | NOT STARTED |
| `8.4` | Implement Excel parsing, validation, and roll-number matching engine | NOT STARTED |
| `8.5` | Implement Excel upload preview, error handling, and confirmed result updates | NOT STARTED |
| `8.6` | Implement OA result management | NOT STARTED |
| `8.7` | Implement multiple interview rounds tracking | NOT STARTED |
| `8.8` | Implement final result upload and offer recording | NOT STARTED |
| `8.9` | Implement recruitment-stage history | NOT STARTED |
| `8.10` | Test the complete recruitment lifecycle | NOT STARTED |

### Stage 9: Notifications and Communication
| Task | Description | Status |
| :--- | :--- | :--- |
| `9.1` | Build general placement notifications | NOT STARTED |
| `9.2` | Implement job announcement notifications | NOT STARTED |
| `9.3` | Implement eligibility update notifications | NOT STARTED |
| `9.4` | Implement application status update notifications | NOT STARTED |
| `9.5` | Implement OA and interview schedule/result notifications | NOT STARTED |
| `9.6` | Implement final result notifications | NOT STARTED |
| `9.7` | Integrate email notification dispatch | NOT STARTED |
| `9.8` | Implement notification history and delivery logs | NOT STARTED |

### Stage 10: Placement Analytics and Reports
| Task | Description | Status |
| :--- | :--- | :--- |
| `10.1` | Build placement analytics dashboard | NOT STARTED |
| `10.2` | Implement registration and verification statistics | NOT STARTED |
| `10.3` | Implement eligible-student statistics | NOT STARTED |
| `10.4` | Implement application and selection statistics (unique vs. offers) | NOT STARTED |
| `10.5` | Implement branch-wise reports | NOT STARTED |
| `10.6` | Implement company-wise and role-wise reports | NOT STARTED |
| `10.7` | Implement compensation statistics (stipend vs. CTC separated) | NOT STARTED |
| `10.8` | Implement Excel placement report generation | NOT STARTED |

### Stage 11: Security, Quality Assurance and Testing
| Task | Description | Status |
| :--- | :--- | :--- |
| `11.1` | Review authentication and backend permissions | NOT STARTED |
| `11.2` | Review data privacy and HR contact isolation | NOT STARTED |
| `11.3` | Test every major feature | NOT STARTED |
| `11.4` | Test incorrect and incomplete inputs | NOT STARTED |
| `11.5` | Test file upload security | NOT STARTED |
| `11.6` | Test data isolation between students | NOT STARTED |
| `11.7` | Test bulk Excel processing edge cases | NOT STARTED |
| `11.8` | Review OWASP web application vulnerabilities | NOT STARTED |
| `11.9` | Fix identified bugs | NOT STARTED |
| `11.10` | Test database backup and recovery | NOT STARTED |
| `11.11` | Perform end-to-end testing | NOT STARTED |

### Stage 12: Deployment and Institutional Launch
| Task | Description | Status |
| :--- | :--- | :--- |
| `12.1` | Evaluate deployment options | NOT STARTED |
| `12.2` | Configure production frontend | NOT STARTED |
| `12.3` | Configure production backend | NOT STARTED |
| `12.4` | Configure secure production database | NOT STARTED |
| `12.5` | Configure domain and HTTPS | NOT STARTED |
| `12.6` | Configure private production file storage | NOT STARTED |
| `12.7` | Configure backups and monitoring | NOT STARTED |
| `12.8` | Verify production permissions and remove test data | NOT STARTED |
| `12.9` | Perform live application testing | NOT STARTED |
| `12.10` | Prepare institutional demonstration | NOT STARTED |
| `12.11` | Plan a controlled pilot rollout | NOT STARTED |

---

## 15. Immediate Next Steps

### Stage 0 Completed (`Tasks 0.1–0.10`) — Roadmap Sign-Off Scope
- All Stage 0 planning, architecture, folder skeleton, environment, Git/GitHub, `AGENTS.md`, and baseline documentation tasks (`0.1`–`0.10`) are **COMPLETED**.
- **Roadmap Approval Boundary:** The project owner's Task `0.10` approval covers the **Stages `0`–`12` development sequence and currently confirmed scope**, not unresolved institutional policies (`Q02`–`Q32`, which remain `PENDING CONFIRMATION`).

### Next Scheduled Milestone (`Stage 1, Task 1.8` — Task `1.7` Completed)
- **Completed in Stage 1:** Tasks `1.1` (Low-fidelity wireframes in `docs/UI_WIREFRAMES.md`), `1.2` (Design tokens & foundational primitives in `frontend/`), `1.3` (`AppLayout` shell and isolated `DesignSystemShowcase`), `1.4` (Centralized 6-role navigation, `SidebarNav`, dev-only `RolePreviewSwitcher`, and production `SignedOutWorkspace`), `1.5` (`AuthLayout`, `LoginPage`, 4-step `StudentRegistrationPage` with all `20` confirmed fields + separate bonafide selection, and optional `RecruiterRegistrationPage` with in-memory state only), `1.6` (all six role dashboards with `#F1F5F9` canvas and `Inter` Semibold tabular KPIs, `64px` header bar, `DevPreviewHost` / `DevPreviewPanel` Vite production boundary, concise sidebar labels, and separated Faculty compensation summary), and `1.7` (Batches `1.7.1`–`1.7.3`: reusable form controls & `FormErrorSummary`, `Button` loading/outline variants, `StatusBadge`/`StatusIndicator`, `BoundaryStates`, `FilterBar`, overflow-keyboard-accessible `DataTable`, accessible `ConfirmationModal` with scrollable body, and dev-only showcase coverage; Batch `1.7.4` architectural decision approved to defer migrating the four existing inline dashboard tables until their respective functional implementation tasks).
- **Next Scheduled Task:** **Stage 1, Task `1.8` — Implement responsive layouts** (starting only after Task `1.7` Git commit/push synchronization and explicit project-owner approval of Task `1.8`).
- **Stage 1–12 Pending Institutional Dependencies:** `Q02` (login method), `Q08` (external recruiter rollout), `Q03` (student correction channel), `Q05` (faculty sign-off triggers), `Q06` (institute policy rules), `Q13` (staff role/scope grants), `Q14` (authorized T&P editors), `Q15` (private HR contact operational rules), `Q18` (20-field validation/grading rules), `Q21` (bonafide formats/limits), `Q23` (company/recruiter scope), `Q25` (Gender/PwD rule use), and `Q30` (analytics offer counting) remain `PENDING CONFIRMATION`.
