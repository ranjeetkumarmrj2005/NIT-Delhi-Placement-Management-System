# Project Brief — NIT Delhi Placement Management System (PMS)

> **Authoritative Source:** Extracted from [NIT_DELHI_PMS_DEVELOPMENT_PLAN.md](../NIT_DELHI_PMS_DEVELOPMENT_PLAN.md) (`§§1.1–1.2, 1.5, 2, 12`).  
> **Non-Endorsement Notice:** Independent software development and portfolio project; **not** officially endorsed, hosted, or deployed by NIT Delhi without formal institutional authorization.

---

## 1. Purpose and Vision

The **Placement Management System (PMS)** aims to digitize and centralize campus placement operations for the Training and Placement (T&P) Cell into one reliable, role-based web platform. Rather than serving as a static brochure or demo UI, it is planned to support the full recruitment lifecycle from student registration and certificate verification through drive announcements, automatic eligibility checks, applications, multi-round shortlisting, notifications, and placement analytics.

---

## 2. Current Manual Process vs. Proposed PMS (`§2.1`)

| Activity | Current Pain Points | How the PMS Improves It |
| :--- | :--- | :--- |
| **Student Data Collection** | Collected via Google Forms into Sheets; typos, duplicate roll numbers, and unverified CGPA values are hard to catch. | Multi-section registration with duplicate checks, read-only submission lock, and structured multi-semester storage. |
| **Academic Verification** | Coordinators manually cross-check PDFs/bonafide certificates against spreadsheets without an audit trail. | Side-by-side private certificate inspection, discrepancy flags, faculty overrides with mandatory reasons, and audit logs. |
| **Job Announcements & Eligibility** | T&P manually filters spreadsheets by branch, CGPA, and backlogs and posts updates in WhatsApp/email. | Automatic, explainable eligibility evaluation on verified student records plus dedicated "Eligible Opportunities" view. |
| **Student Applications** | Separate Google Forms per drive allow accidental duplicate submissions or ineligible applicants. | Backend-enforced eligibility, deadlines, and database uniqueness (`one application per student per drive`). |
| **Shortlists & Results** | Recruiters send spreadsheets with inconsistent headers; T&P manually matches roll numbers. | Dynamic Excel column mapping, roll-number matching, duplicate/unmatched detection, and mandatory Preview & Confirm before saving. |
| **Placement Analytics** | End-of-season summaries rely on error-prone manual spreadsheet formulas. | Real-time reports clearly separating **unique students placed** from **total offers**, and **monthly stipends** from **annual CTC**. |

---

## 3. Core Product Principles (`CONFIRMED`, `§§1.2, 1.5`)

1. **T&P Cell as Central Authority:** T&P governs approvals, drive publication, and official student communication.
2. **Hybrid Recruiter Support (Offline-First Guarantee):** Approved recruiters may optionally log in, **but every drive must work 100% end-to-end when recruiters operate solely via email and spreadsheets**.
3. **Recruiter Privacy by Default:** Recruiter HR names, direct emails, and phone numbers are confidential and excluded from student-facing views, notifications, and exports.
4. **Locked, Audited Student Profiles:** Students cannot edit submitted records directly; authorized staff perform corrections while preserving original values and audit history.
5. **Configurable Institutional Policies:** Rules such as offer caps, dream tiers, and withdrawal restrictions are never invented or hardcoded; they remain configurable pending institutional confirmation.

---

## 4. User Groups Overview

The platform serves six distinct roles: **Student**, **T&P Coordinator**, **Senior T&P Coordinator**, **Faculty Coordinator / T&P Officer**, **Recruiter / HR** (optional), and **Super Admin**.  
For detailed responsibilities, the preliminary permission matrix, and open authorization questions, see [USER_ROLES_AND_PERMISSIONS.md](USER_ROLES_AND_PERMISSIONS.md).

---

## 5. End-to-End Recruitment Lifecycle (`§2.2`)

1. **Setup & Onboarding:** Student registers (`20` fields + private bonafide certificate) -> Senior Coordinator verifies CGPA and active backlog status -> Faculty Coordinator reviews/approves or overrides with a recorded reason.
2. **Company & Drive Setup:** T&P creates company and drive from emailed job details (or reviews optional recruiter proposal) with drive-specific criteria, compensation units, deadlines, and ordered rounds -> Drive publishes after required approvals.
3. **Eligibility & Application:** Eligibility engine evaluates verified records and explains ineligibility or `pending verification` -> Eligible students apply once -> T&P exports authorized applicant list for the recruiter.
4. **Selection Rounds:** T&P uploads emailed shortlist/OA/interview sheets -> maps columns, matches roll numbers, previews, and confirms -> round statuses and stage history update separately from overall application status.
5. **Closure & Reporting:** Final selections and offer outcomes are recorded -> students receive sanitized in-app and email notifications -> analytics update unique placed counts, total offers, and separated stipend/CTC metrics.

*(Documentation note from `§1.5`: Section 2.2 of the master plan labels the lifecycle as "20-Step" in its heading while enumerating 14 lifecycle steps in its table across these 5 phases.)*

---

## 6. Key Project Risks & Mitigations (`§12`)

| Risk | Mitigation Strategy |
| :--- | :--- |
| **Scope creep / building everything at once** | Strict 13-stage, one-task-at-a-time workflow with owner review after every task (`AGENTS.md`). |
| **Exposing HR contacts or student certificates** | Private non-public storage, authenticated file streaming, DTO field stripping, and security tests. |
| **Hardcoding unconfirmed institute policies** | Separate company `eligibility_criteria` from configurable `institute_policy_rules`; wait for `Q06, Q25, Q27, Q30`. |
| **Inconsistent recruiter Excel formats** | Dynamic column mapping, duplicate/unmatched detection, and mandatory Preview & Confirm before database writes. |
| **Rigid 4-semester or single-round schemas** | Normalized multi-semester `academic_records` and per-drive configurable `recruitment_rounds`. |
| **Real data or secrets leaked in public Git** | Strict `.gitignore`, synthetic-only test data, local noreply Git email, and pre-commit `git diff` review. |
