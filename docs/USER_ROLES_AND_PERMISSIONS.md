# User Roles and Permissions

> **Authoritative Source:** Extracted from [NIT_DELHI_PMS_DEVELOPMENT_PLAN.md](../NIT_DELHI_PMS_DEVELOPMENT_PLAN.md) (`§§1.5, 3, 5.4, 13`).  
> Entries marked `Cond.` or `PENDING CONFIRMATION` must not be assumed or hardcoded without institutional confirmation (`AGENTS.md` Rules 5 & 17).

---

## 1. Core Access-Control Principle (`CONFIRMED`, `§3.2`)

Frontend navigation and hidden buttons are strictly UX convenience—**never a security boundary**. Every backend API endpoint must independently enforce:
1. **Authentication:** Verify the active session (`401 Unauthorized` if missing/invalid).
2. **Role & Permission Authorization (RBAC):** Verify the caller's role grants the action (`403 Forbidden` if denied).
3. **Record-Level Scope / Ownership:** Verify the caller is permitted to access that specific student record, certificate, company, or drive.

---

## 2. Six User Roles & Authorization Boundaries (`CONFIRMED`, `§§1.5, 3.1, 5.4`)

| Role | Permitted Scope & Responsibilities | Hard Boundaries |
| :--- | :--- | :--- |
| **Student** | Registers once per season (`20` fields + bonafide), views own profile, verification status, published drives, explainable eligibility, own applications, round progress, notices, and final selection. | Profile is read-only after submission; cannot view peer profiles, results, or certificates; **never** sees recruiter HR contacts. |
| **T&P Coordinator** | Manages day-to-day operations within assigned permissions: companies, drives, approved announcements, applications, authorized applicant exports, Excel result uploads, rounds, notifications, and placement records. | Drive operations alone confer **no** authority to verify certificates or make post-submission academic corrections (`§3.3`, `§5.4`). |
| **Senior T&P Coordinator** | Performs operational tasks plus **academic verification**: inspects private student certificates/supporting docs, verifies CGPA and active backlog status, flags discrepancies, and executes authorized audited corrections. | Actions on student academic claims and corrections are logged with original values preserved. |
| **Faculty Coordinator / T&P Officer** | Institutional oversight: reviews verification decisions, approves/rejects/overrides with a mandatory recorded reason, approves companies/drives where required, monitors coordinator activity, and views full reports. | Mandatory sign-off triggers remain `PENDING CONFIRMATION` (`Q05`). |
| **Recruiter / HR** *(Optional)* | With approved access: submits company registration requests, proposes JDs/criteria/compensation, views explicitly shared company/drive data, and submits shortlists/results for T&P review. | Cannot view other companies' drives or private student academic documents (bonafides/grade cards). T&P can run every drive with zero recruiter login. |
| **Super Admin** | System administration: manages user accounts, roles, permissions, system settings, platform health, and authorized audit inspection. | Holds **no** routine academic verification or recruitment operational authority unless separately assigned an operational role. |

---

## 3. Preliminary Role–Permission Matrix (`§3.3`)

Legend: `Yes` = Permitted | `Own` = Own records only | `Scoped` = Assigned/shared company or drive only | `Cond.` = Conditional (`PENDING CONFIRMATION`) | `No` = Strictly denied

| Module / Action | Student | T&P Coord. | Senior T&P Coord. | Faculty Coord. / TPO | Recruiter / HR | Super Admin |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Register & Submit Student Profile | Own | No | No | No | No | No |
| View Student Private Profiles | Own | Cond. (Op. need) | Yes | Yes | Cond. (Applicants only, no sensitive docs) | Audit/Admin only |
| Edit Student Profile After Submission | No | No | Yes (Authorized + Logged) | Yes (Override + Logged) | No | No (System accounts only) |
| View Bonafide / Academic Documents | Own | No (Unless authorized) | Yes | Yes | No | No |
| Verify / Flag Student Academic Data | No | No | Yes | Yes | No | No |
| Approve / Override Verification Decision | No | No | No | Yes (Reason required) | No | No |
| Create / Edit Company Records | No | Yes | Yes | Yes | Own (Request/Draft) | No |
| Approve Recruiter / Company Registration | No | Cond. | Cond. | Yes (Policy-based) | No | Account activation |
| View Recruiter Private Contact Info | **No (Strictly Forbidden)** | Yes | Yes | Yes | Own | Cond. (Admin support) |
| Create / Edit Recruitment Drives & JDs | No | Yes | Yes | Yes | Own (Draft/Propose) | No |
| Approve / Publish Recruitment Drive | No | Cond. (Publish approved) | Cond. | Yes (Where required) | No | No |
| View Published Job Announcements | Yes | Yes | Yes | Yes | Own | Read-only if needed |
| Apply / Withdraw Application | Own (Eligible + Policy) | No | No | No | No | No |
| Export Applicant Lists (Excel) | No | Yes (No private HR info) | Yes | Yes | Scoped (Approved list) | No |
| Upload Shortlists / OA / Interview / Final Results | No | Yes (With preview) | Yes (With preview) | Yes | Scoped (Submit for T&P review) | No |
| Send Placement Notifications | No | Yes | Yes | Yes | No | System alerts |
| View Analytics & Placement Reports | No (Own summary only) | Operational | Operational | Full | Own drive stats | System metrics |
| Manage Users, Roles & Permissions | No | No | No | Cond. (Coord. oversight) | No | Yes |
| View Full System Audit Logs | No | No | Verification history | Yes (Oversight) | No | Yes |

---

## 4. Non-Negotiable Privacy & Isolation Rules (`§5.4`, `§10`)

- **Confidential Recruiter Contacts:** Recruiter HR names, direct emails, and phone numbers are stripped from all student-facing APIs, drive announcements, notifications, and exports. *(Master plan `§1.5` records that the draft contact-disclosure exception in `§1.2` grants no disclosure authority without confirmed policy under `Q15`.)*
- **Private Evidence & Audit Separation:** Viewing a dashboard or audit summary never by itself authorizes downloading an underlying bonafide certificate (`§5.4`).
- **Sensitive Fields:** Gender and PwD status are collected on registration (`§1.4`) but may not be used in eligibility criteria without explicit institutional authorization (`Q25`).

---

## 5. Unresolved Authorization Questions (`PENDING CONFIRMATION`, `§13`)

These questions must be confirmed before implementing final RBAC grants in **Stage 3 (`Task 3.4`)** and dependent stages:

- `Q02` / `Q11`: Institutional login method (SSO vs. email/password), account linking, and initial Super Admin provisioning (Institutional IT).
- `Q05`: Which verifications, overrides, companies, and drives require mandatory Faculty Coordinator sign-off (Faculty Coordinator).
- `Q08`: When external recruiter self-service opens and who verifies company representation (T&P Cell).
- `Q13`: Who grants/revokes roles and company/drive/season assignments, plus conditional profile/document/audit views including multi-role users (Faculty Coordinator).
- `Q14`: Reconciling Task `4.8` authorized T&P editors with the matrix restriction on ordinary coordinators, and who reviews corrections/overrides (Faculty Coordinator).
- `Q15`: Who may access private HR contacts for operations/support, and resolving any disclosure-exception policy (Faculty Coordinator).
- `Q16`: Collection, viewing, and sharing rules per student data category including resumes, results, sensitive fields, and exports (T&P Cell).
- `Q23`: Exact applicant fields T&P may share per company/drive and access expiration (T&P Cell).
- `Q25`: Whether any drive use of gender or PwD status is authorized (Faculty Coordinator).
