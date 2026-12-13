# Low-Fidelity UI Wireframes & Screen Architecture

> **Stage 1, Task `1.1` Deliverable** (Documentation-Only Low-Fidelity Wireframes)  
> **Authoritative Source:** [NIT_DELHI_PMS_DEVELOPMENT_PLAN.md](../NIT_DELHI_PMS_DEVELOPMENT_PLAN.md) (`§§1.4–1.5, 3, 5.4–5.5, 7, 13`) and [USER_ROLES_AND_PERMISSIONS.md](USER_ROLES_AND_PERMISSIONS.md).  
> **Branding Notice:** Uses neutral placeholder identity (**Placement Management Portal**). Official NIT Delhi logos, branding, or endorsement claims are strictly excluded until formal institutional authorization (`Q32`).  
> **Data Notice:** Every name, roll number, email, company, and figure below is **100% synthetic** (`e.g., 2024ECE901`, `Apex Systems Pvt. Ltd.`).  
> **Visual Scope:** Low-fidelity structure only (layout, navigation, forms, tables, workflows, and states). Color tokens, typography polish, and React code belong to Tasks `1.2`–`1.8`.

---

## Table of Contents

1. [Shared App Shell (Desktop, Tablet & Mobile)](#1-shared-app-shell-desktop-tablet--mobile)
2. [Shared Cross-Role Screens & Boundary States](#2-shared-cross-role-screens--boundary-states)
3. [Role-Based Navigation Matrix](#3-role-based-navigation-matrix)
4. [Student Wireframes (Registration, Dashboard, Profile, Drives, Applications)](#4-student-wireframes)
5. [T&P Coordinator Wireframes (Hybrid Companies, Drives, Applicants & Excel Import/Export)](#5-tp-coordinator-wireframes)
6. [Senior T&P Coordinator Wireframes (Verification Queue, Certificate Inspector & Corrections)](#6-senior-tp-coordinator-wireframes)
7. [Faculty Coordinator / T&P Officer Wireframes (Reviews, Overrides & Analytics)](#7-faculty-coordinator--tp-officer-wireframes)
8. [Recruiter / HR Wireframes (Optional Gated Portal — PENDING CONFIRMATION Q08)](#8-recruiter--hr-wireframes-pending-confirmation--q08)
9. [Super Admin Wireframes (Users, Roles, Settings & Audit Logs)](#9-super-admin-wireframes)
10. [End-to-End User Flow Maps](#10-end-to-end-user-flow-maps)
11. [Pending Decisions & Design Assumptions](#11-pending-decisions--design-assumptions)

---

## 1. Shared App Shell (Desktop, Tablet & Mobile)

Every authenticated user sees the **same outer shell**, while the navigation links and main content routes change strictly according to their active role (and are re-enforced on the backend).

### 1.1 Desktop Layout (`>= 1024px`)

```text
+-----------------------------------------------------------------------------------+
| [Logo Placeholder] Placement Management Portal     [Season: 2026-27] [Bell (3)] [U] |
+---------------------+-------------------------------------------------------------+
| ROLE: <Role Badge>  | Breadcrumb: Home / <Current Section>                        |
|---------------------|-------------------------------------------------------------+
| > Dashboard         |                                                             |
|   Menu Item 2       |   [ Page Title ]                          [ Primary Action ]|
|   Menu Item 3       |                                                             |
|   Menu Item 4       |   +-----------------------------------------------------+   |
|   Menu Item 5       |   | Main Content Area (KPI Cards / Forms / Data Table)  |   |
|                     |   +-----------------------------------------------------+   |
|                     |                                                             |
|---------------------|-------------------------------------------------------------+
| Signed in as:       |                                                             |
| <Synthetic Name>    |   Footer: Independent Development Prototype (No Official    |
| [ Sign Out ]        |   Endorsement)                                              |
+---------------------+-------------------------------------------------------------+
```

### 1.2 Tablet Layout (`768px – 1023px`)

```text
+-------------------------------------------------------------+
| [=] Placement Management Portal    [2026-27] [Bell (3)] [U] | <-- Sidebar collapses to
+------+------------------------------------------------------+     icon rail or drawer
| [D]  | Breadcrumb: Home / <Current Section>                 |
| [P]  | [ Page Title ]                    [ Primary Action ] |
| [O]  |                                                      |
| [A]  | +-----------------------+  +-----------------------+ | <-- KPI cards wrap 2-up
| [N]  | | KPI Card 1            |  | KPI Card 2            | |
|      | +-----------------------+  +-----------------------+ |
|      | +--------------------------------------------------+ |
|      | | Forms: 1-2 cols | Wide Tables: Horizontal Scroll | | <-- Sticky first column
|      | +--------------------------------------------------+ |     for Roll No / Name
+------+------------------------------------------------------+
```

- **Navigation:** Left sidebar collapses to a compact icon rail (or toggles as a slide-over drawer via `[=]`) to preserve horizontal space for tables and forms.
- **Complex Panels:** Side-by-side verification (`§6.1`) stacks vertically (`Claims` above `Bonafide Viewer`) or uses a resizable/compact split; multi-column KPI rows wrap from 4 columns to 2 columns.

### 1.3 Mobile Layout (`< 768px`)

```text
+---------------------------------------+
| [=] Placement Portal  [Bell (3)] [U]  |  <-- Tap [=] opens slide-over nav drawer
+---------------------------------------+
| Role: <Role Badge>                    |
|---------------------------------------|
| [ Page Title ]                        |
| [ Primary Action Button (Full Width) ]|
|                                       |
| +-----------------------------------+ |
| | Stacked Summary Card 1            | |  <-- KPI grids stack 1 column wide
| +-----------------------------------+ |
| +-----------------------------------+ |
| | Stacked Summary Card 2            | |
| +-----------------------------------+ |
|                                       |
| +-----------------------------------+ |
| | Data Table (Horizontal Scroll /   | |  <-- Wide tables convert to mobile cards
| | Compact Card List)                | |      or scroll cleanly horizontally
| +-----------------------------------+ |
+---------------------------------------+
```

---

## 2. Shared Cross-Role Screens & Boundary States

### 2.1 Login Screen (`Shared — Unauthenticated`)

*(**PENDING CONFIRMATION — `Q02`:** Final authentication method—Institutional SSO vs. Email+Password vs. Hybrid—awaiting Institutional IT decision before Stage 3 `3.1`.)*

```text
+-------------------------------------------------------------------+
|                   Placement Management Portal                     |
|         Independent Prototype — Neutral Branding Only             |
+-------------------------------------------------------------------+
|                                                                   |
|   +-----------------------------------------------------------+   |
|   |  Sign In                                                  |   |
|   |                                                           |   |
|   |  [ PENDING Q02: Institutional SSO Button Placeholder ]      |   |
|   |  (e.g., "Continue with Institutional Account" if SSO)     |   |
|   |                                                           |   |
|   |  -------------------- OR (If Password Auth) ------------  |   |
|   |  Email Address                                            |   |
|   |  [ riya.2024ece901@example.edu                        ]   |   |
|   |                                                           |   |
|   |  Password                                                 |   |
|   |  [ ****************                                   ]   |   |
|   |                                                           |   |
|   |  [ Sign In ]               [ Forgot Password? (Q02) ]     |   |
|   +-----------------------------------------------------------+   |
|                                                                   |
|   New Student?   [ Register for Placement Season ]                |
|   Recruiter?     [ Request Company Access (PENDING Q08) ]         |
+-------------------------------------------------------------------+
```

**States on Login:**
- **Loading:** `[ Signing in... ]` disabled button + spinner.
- **Validation Error:** Inline error under empty/malformed email (`"Enter a valid email address"`).
- **Auth Error Banner:** Generic message (`"Invalid credentials or account inactive"` — never leaks whether email exists).
- **Account Deactivated:** Notice directing user to contact system administrator.

---

### 2.2 Notification Center (`Shared — Authenticated`)

```text
+-------------------------------------------------------------------+
| Notifications                               [ Mark All as Read ]  |
| Filter: [ All | Unread | Drives | Rounds | Verification ]         |
+-------------------------------------------------------------------+
| * [NEW] Drive Published: Apex Systems Pvt. Ltd. (SDE Intern)      |
|   Check your eligibility status. (No HR contact info shown)  2m   |
|-------------------------------------------------------------------|
|   [INFO] Verification Update: Bonafide verified by Senior Coord   |
|   Your academic profile is now eligible for drive checks.    1d   |
|-------------------------------------------------------------------|
| * [ACTION] OA Schedule: CloudWave Labs (2026-12-20 10:00 IST)     |
|   Check "My Applications" for reporting instructions.        3d   |
+-------------------------------------------------------------------+
```

- **Empty State:** `"No notifications yet. Placement updates and round schedules will appear here."`
- **Privacy Rule:** Zero confidential recruiter HR names, direct emails, or phone numbers ever appear in notification payloads (`§§5.4, 12`).

---

### 2.3 Reusable Boundary States (Applied Across All Role Screens)

```text
[ 1. LOADING STATE ]                  [ 2. EMPTY STATE ]
+---------------------------------+   +---------------------------------+
| [=====]   [=====]   [=====]     |   |      ( Empty Folder Icon )      |
| [===========================]   |   |  No matching records found.     |
| [===========================]   |   |  Try adjusting your filters or  |
| (Skeleton rows preserve layout) |   |  [ Clear Filters ]              |
+---------------------------------+   +---------------------------------+

[ 3. VALIDATION / API ERROR ]         [ 4. ACCESS DENIED (403) ]
+---------------------------------+   +---------------------------------+
| (!) Action could not complete:  |   | 403 — Access Restricted         |
| * CGPA must be between 0 & 10.  |   | You do not have permission to   |
| * Bonafide file must be PDF/PNG.|   | view this resource or page.     |
| [ Dismiss ]     [ Retry ]       |   | [ Return to My Dashboard ]      |
+---------------------------------+   +---------------------------------+
```

---

## 3. Role-Based Navigation Matrix

*(Navigation links follow `USER_ROLES_AND_PERMISSIONS.md §3`. Items marked `Cond.` or `PENDING` stay gated until institutional decisions confirm them.)*

| Role | Sidebar Navigation Items | Excluded / Blocked Areas |
| :--- | :--- | :--- |
| **Student** | `Dashboard`, `My Profile (Locked)`, `Eligible Opportunities`, `All Drives`, `My Applications`, `Notifications` | Other students' profiles/docs, HR contact details, T&P operational tools, verification queue, admin tools |
| **T&P Coordinator** | `Dashboard`, `Companies`, `Recruitment Drives`, `Applicants & Excel Import/Export`, `Announcements`, `Operational Reports`, `Notifications` | Certificate verification / academic correction queue (unless authorized — `PENDING Q13/Q14`), Super Admin settings |
| **Senior T&P Coordinator** | `Dashboard`, `Verification Queue`, `Student Corrections`, `Companies`, `Recruitment Drives`, `Applicants & Results`, `Notifications` | Faculty-only override decision approval (`§3.3`), Super Admin account/role management |
| **Faculty Coordinator / TPO** | `Dashboard`, `Verification Reviews & Overrides`, `Company & Drive Approvals`, `Analytics & Reports`, `Coordinator Audit Summary`, `Notifications` | Super Admin system settings (`§3.3` `Cond.` user management noted `PENDING Q13`) |
| **Recruiter / HR** *(Optional — `PENDING Q08`)* | `Dashboard`, `Company Profile`, `Propose Drive`, `Shared Applicants`, `Submit Results` | Other companies' drives/applicants, student bonafide certificates/grade cards, internal analytics |
| **Super Admin** | `Dashboard`, `User Accounts`, `Roles & Permissions`, `System Settings`, `Audit Logs` | Routine academic verification, certificate viewing, or running recruitment drives |

---

## 4. Student Wireframes

### 4.1 Multi-Section Student Registration Form (`§1.4` — `10` Personal + `8` Academic + `2` Additional Fields + Separate Bonafide Upload)

*Shown once at placement season registration (`Task 4.1`). Contains **exactly the 20 confirmed fields** (`10` personal + `8` academic + `2` additional fields) plus `1` separate required Bonafide Certificate upload, followed by a mandatory **Step 4: Review & Confirm** screen before locking.*

```text
+-------------------------------------------------------------------------+
| Student Placement Registration    Step [1] -> [2] -> [3] -> [4: Review] |
| Warning: Submitted details become READ-ONLY. Review carefully.          |
+-------------------------------------------------------------------------+

--- STEP 1 OF 4: PERSONAL INFORMATION (10 Fields) -------------------------
| 1. Institutional Email *  [ riya.2024ece901@example.edu              ]  |
| 2. Personal Email ID *    [ riya.sharma.synth@example.com            ]  |
| 3. Full Name *            [ Riya Sharma                              ]  |
| 4. Roll Number *          [ 2024ECE901                               ]  |
| 5. Branch *               [ v Select Branch (ECE)                    ]  |
| 6. Date of Birth *        [ 2005-04-12                               ]  |
| 7. Gender *               [ v Select Gender                          ]  |
| 8. Contact Number *       [ +91 90000 00001                          ]  |
| 9. Nationality *          [ Indian                                   ]  |
| 10. Permanent Address *   [ 123 Synthetic Street, New Delhi 110001   ]  |
|                                                         [ Next: Academic ]

--- STEP 2 OF 4: ACADEMIC INFORMATION (8 Fields) --------------------------
| 11. CGPA (up to 4th Sem)* [ 8.42 ]   12. Any Active Backlog?* ( )Yes(o)No
|   Note: Schema supports future Sem 5-8+ updates (Q04 PENDING).          |
|                                                                         |
| 13. 10th Passing Year *   [ 2022 ]   14. 10th % / CGPA *     [ 93.4 % ] |
| 15. 10th Board *          [ CBSE                                      ] |
| 16. 12th Passing Year *   [ 2024 ]   17. 12th % / CGPA *     [ 91.8 % ] |
| 18. 12th Board *          [ CBSE                                      ] |
|                                            [ Back ] [ Next: Additional ]

--- STEP 3 OF 4: ADDITIONAL FIELDS (2) & SEPARATE BONAFIDE UPLOAD ---------
| 19. Resume Link *         [ https://example.com/resume/2024ece901    ]  |
| 20. Is PwD? *             ( ) Yes   (o) No                              |
|   Note: Gender & PwD are not eligibility criteria without Q25 approval. |
|                                                                         |
| Separate Required Upload — Bonafide Certificate (Private Storage):      |
|   [ Choose File (PDF/JPG/PNG, max size PENDING Q21) ]  bonafide_901.pdf |
|                                           [ Back ] [ Next: Review All ] |

--- STEP 4 OF 4: REVIEW & CONFIRM BEFORE PROFILE LOCK (No New Fields) -----
| Review Your Submission (Read-Only Lock Warning)                         |
|-------------------------------------------------------------------------|
| Personal (10 fields): Riya Sharma | 2024ECE901 | ECE | ...   [ Edit 1 ] |
| Academic (8 fields):  CGPA 8.42 | Backlog: No | 10th/12th    [ Edit 2 ] |
| Additional (2) + File: Resume Link | PwD: No | bonafide_901  [ Edit 3 ] |
|                                                                         |
| [x] I confirm all 20 fields and my uploaded bonafide certificate are    |
|     accurate. Once submitted, my profile will lock read-only.           |
|                               [ Back ] [ Confirm & Submit Registration ]|
+-------------------------------------------------------------------------+
```

**Validation & Error States:**
- Missing required field, invalid CGPA (`< 0` or `> 10`), invalid file type (e.g., `.exe`), or duplicate Roll Number / Institutional Email triggers an inline validation banner before advancing or submitting.
- Clicking `[ Edit 1 / 2 / 3 ]` on Step 4 jumps back to that step with entered values preserved before locking.

---

### 4.2 Student Dashboard (`1.6`)

```text
+-------------------------------------------------------------------------+
| Welcome, Riya Sharma (2024ECE901 | ECE)                                 |
+-------------------------------------------------------------------------+
| [ Verification Status ]   [ Eligible Drives ]   [ Applied ]  [ Offers ] |
|   VERIFIED (CGPA 8.42)          4 Open              2            0      |
|   Active Backlog: No      [ View Eligible ]     [ Track ]    [ View ]   |
+-------------------------------------------------------------------------+
| [!] If Verification is PENDING:                                         |
|     "Academic review in progress. Drives show Pending Verification      |
|      until Senior/Faculty review completes."                            |
+-------------------------------------------------------------------------+
| Eligible Opportunities (Quick List)                   [ See All -> ]    |
|-------------------------------------------------------------------------|
| Apex Systems Pvt. Ltd. | SDE Intern | Stipend: 45,000/mo | Due: Dec 18  |
|   Eligibility: ELIGIBLE                                 [ View & Apply ]|
| CloudWave Labs         | Analyst    | CTC: 12.0 LPA      | Due: Dec 21  |
|   Eligibility: ELIGIBLE                                 [ View & Apply ]|
+-------------------------------------------------------------------------+
| Recent Placement Updates                              [ All Notices -> ]|
| * Shortlist uploaded for DataCore Technologies (OA on Dec 19).          |
+-------------------------------------------------------------------------+
```

---

### 4.3 Student My Profile (Read-Only Locked View)

```text
+-------------------------------------------------------------------------+
| My Profile (Read-Only — Locked After Submission)      Status: VERIFIED  |
+-------------------------------------------------------------------------+
| [ Lock Notice ] Submitted records cannot be edited directly.            |
|                                                                         |
| PENDING CONFIRMATION (Q03 — Correction Request Channel):                |
|   Option A (If In-Portal): [ Request Profile Correction ] button        |
|   Option B (If Offline):   "Contact T&P via official channel for edits."|
+-------------------------------------------------------------------------+
| Personal Details (10 fields) | Academic Details (8 fields + Sem History)|
| Additional Fields (2): Resume Link, PwD Status: No                      |
| Bonafide Certificate: bonafide_901.pdf  [ View My Uploaded Document ]   |
+-------------------------------------------------------------------------+
```

---

### 4.4 Eligible Opportunities, All Drives & Job Details

```text
+-------------------------------------------------------------------------+
| Placement Opportunities                                                 |
| Tabs: [ Eligible Opportunities (4) ]  [ All Drives (6) ]                |
| Filters: [ Search Company/Role ] [ Type: All | Intern | Full-Time ]     |
+-------------------------------------------------------------------------+
| Drive Card — Ineligible Example:                                        |
| NovaFin Analytics | Quant Intern | Stipend: 50,000/mo | Deadline: Dec 22|
| Badge: [ INELIGIBLE ]                                                   |
| Reasons: * Branch ECE not in allowed branches (CSE, IT only).           |
|          * Minimum CGPA 8.50 required (your verified CGPA: 8.42).       |
|                                                    [ View Job Details ] |
+-------------------------------------------------------------------------+
| Drive Card — Pending Verification Example:                              |
| Vertex AI Corp | ML Engineer | CTC: 14.0 LPA | Deadline: Dec 25         |
| Badge: [ PENDING VERIFICATION ] (Awaiting academic verification)        |
+-------------------------------------------------------------------------+

--- JOB DETAILS & APPLY MODAL / PAGE --------------------------------------
| Apex Systems Pvt. Ltd. — Software Engineer Intern                       |
| Location: Bengaluru | Type: Internship | Stipend: INR 45,000 / month    |
| Note: No recruiter HR name, direct email, or phone is shown here.       |
|                                                                         |
| Eligibility Criteria Check:                                             |
|   [ok] Branch: ECE (Allowed: CSE, ECE, EE)                              |
|   [ok] Verified CGPA: 8.42 >= 7.00                                      |
|   [ok] Active Backlogs: None (Max allowed: 0)                           |
|   [?]  Institute Policy Check: PENDING CONFIRMATION (Q06 — Offer/tier   |
|        rules not yet confirmed; evaluated only once approved)           |
|                                                                         |
| Planned Rounds: 1. Resume Shortlist -> 2. Online Assessment -> 3. Tech  |
|                                                                         |
| [ Submit Application ] (Subject to confirmed Q06 policy rules)          |
| (Once applied: [ Application Submitted ] + [ Withdraw ] gated by Q27)    |
+-------------------------------------------------------------------------+
```

---

### 4.5 My Applications & Round Progress

```text
+-------------------------------------------------------------------------+
| My Applications                                                         |
+-------------------------------------------------------------------------+
| Company / Role         | Applied On | Overall Status | Current Round    |
|------------------------|------------|----------------|------------------|
| DataCore Tech (SDE)    | 2026-12-10 | Shortlisted    | OA: Scheduled    |
|   Round Timeline: Applied -> Shortlisted (Dec 12) -> OA (Dec 19)        |
| Orbit Robotics (Intern)| 2026-12-08 | Under Review   | Shortlist: Pend. |
|-------------------------------------------------------------------------|
| Final Selection Card (when selected):                                   |
| [ SELECTED ] FinBridge Corp — Graduate Trainee | CTC: 11.5 LPA          |
+-------------------------------------------------------------------------+
```

---

## 5. T&P Coordinator Wireframes

### 5.1 T&P Coordinator Dashboard & Hybrid Company Management

*Supports complete operation without recruiter login (`§§1.2, 5.5 Trace 2`).*

```text
+-------------------------------------------------------------------------+
| T&P Operations Dashboard                                                |
| [ Active Drives: 8 ] [ Total Applicants: 312 ] [ Pending Recruiter: 2 ] |
+-------------------------------------------------------------------------+
| Companies & Recruiters (Hybrid Model)            [ + Add Company (T&P) ]|
| Search: [________________]  Filter: [ All | Approved | Pending Q08 ]    |
|-------------------------------------------------------------------------|
| Company            | Source         | Drives | HR Contacts (Staff Only) |
|--------------------|----------------|--------|--------------------------|
| Apex Systems       | T&P Direct     |   2    | 2 contacts [View/Manage] |
| CloudWave Labs     | Recruiter Req. |   1    | Pending Approval [Review]|
|                                                                         |
| Note: HR contact columns are strictly restricted to authorized staff.   |
+-------------------------------------------------------------------------+
```

### 5.2 Drive & Eligibility Builder (Per-Drive Criteria & Configurable Rounds `8.3`)

```text
+-------------------------------------------------------------------------+
| Create / Edit Recruitment Drive                                         |
+-------------------------------------------------------------------------+
| Company: [ v Apex Systems Pvt. Ltd. ]   Role Title: [ SDE Intern      ] |
| Job Type: (o) Internship  ( ) Full-Time  ( ) Intern + FTE               |
| Compensation: [ 45000 ]  Unit: [ v INR / Month (Stipend) ]              |
|   (Unit forced explicit: Monthly Stipend vs. Annual CTC)                |
| Application Window: Open [ 2026-12-14 ]  Deadline [ 2026-12-20 18:00 ]  |
|                                                                         |
| Per-Drive Eligibility Criteria:                                         |
|   Branches: [x] CSE [x] ECE [x] EE [ ] ME [ ] CE                        |
|   Grad Year: [ 2028 ] (Source PENDING Q20) | Min CGPA: [ 7.00 ]         |
|   Active Backlog Allowed?: ( ) Yes  (o) No (Count source PENDING Q19)   |
|   Optional 10th/12th Min %: 10th [ 70 ]  12th [ 70 ]                    |
|                                                                         |
| Configurable Rounds Sequence (Task 8.3):                                |
|   1. Shortlist -> 2. Online Assessment -> 3. Tech Interview -> 4. HR    |
|   [ + Add Round ]  [ Reorder ]                                          |
|                                                                         |
| Approval Gate (PENDING Q05): [ Save Draft ] [ Submit for Approval/Pub ] |
+-------------------------------------------------------------------------+
```

### 5.3 Applicants & Bulk Excel Import (`Q33`: `8.3` -> `8.4` -> `8.5`)

```text
+-------------------------------------------------------------------------+
| Drive Applicants: Apex Systems — SDE Intern      [ Export Excel (Safe) ]|
| (Export excludes private HR contacts & student bonafide files)          |
+-------------------------------------------------------------------------+
| BULK RESULT UPLOAD WORKFLOW (Tasks 8.3 -> 8.4 -> 8.5)                   |
|                                                                         |
| Step 1 (8.3 Intake): Round: [ v Round 2: Online Assessment ]            |
|   File: [ Choose .xlsx/.csv ]  apex_oa_results_synth.xlsx               |
|                                                                         |
| Step 2 (8.4 Parse & Match): Map Spreadsheet Columns                     |
|   Roll Number Column: [ v "University Roll No" ]                        |
|   Result Column:      [ v "OA Status" ] -> Map "PASS" = Qualified       |
|   [ Run Roll-Number Match Preview ]                                     |
|                                                                         |
| Step 3 (8.5 Mandatory Preview & Confirm — Never Silent Overwrite):      |
|   Summary: [ Matched: 42 ]  [ Unmatched: 2 ]  [ Duplicates: 1 ]         |
|   --------------------------------------------------------------------- |
|   Row | Roll No    | Student Name | Match Status | Proposed Update      |
|   1   | 2024ECE901 | Riya Sharma  | MATCHED      | OA -> Qualified      |
|   2   | 2024CSE999 | (Unknown)    | UNMATCHED    | Skipped / Error Flag |
|   3   | 2024ECE901 | Riya Sharma  | DUPLICATE    | Requires Resolution  |
|   --------------------------------------------------------------------- |
|   [ Cancel Import ]                [ Confirm & Apply Matched Updates ]  |
+-------------------------------------------------------------------------+
```

### 5.4 Mobile Behavior for Bulk Excel Import (`< 768px`)

```text
+---------------------------------------+
| Bulk Upload: Apex Systems (OA)        |
| Step 3 of 3: Preview & Confirm        |
+---------------------------------------+
| [Matched: 42][Unmatched: 2][Dupes: 1] | <-- Filterable summary chips
| Filter: [ All | Errors Only ]         |
|---------------------------------------|
| Card #1: 2024ECE901 — Riya Sharma     | <-- Wide preview table stacks
|   Status: MATCHED -> OA: Qualified    |     into compact mobile cards
|---------------------------------------|
| Card #2: 2024CSE999 — (Unknown)       |
|   Status: UNMATCHED (Skipped/Error)   |
+---------------------------------------|
| Sticky Footer:                        |
| [ Cancel ]   [ Confirm Matched (42) ] | <-- Explicit confirm stays visible
+---------------------------------------+
```

- Steps `8.3` (round/file intake) and `8.4` (column mapping dropdowns) render as full-width vertical controls so coordinators can review mismatched/duplicate rows safely even on narrow screens without horizontal table distortion.

---

## 6. Senior T&P Coordinator Wireframes

### 6.1 Verification Queue & Side-by-Side Private Certificate Inspector (`4.6`–`4.9`)

```text
+-------------------------------------------------------------------------+
| Senior Coordinator — Academic Verification Queue                        |
| Filter: [ Pending (18) | Flagged (3) | Resubmitted (2) | Verified (94) ]|
+-----------------------------------+-------------------------------------+
| LEFT: Student Claims & Actions    | RIGHT: Private Bonafide Viewer      |
|-----------------------------------|-------------------------------------|
| Student: Aarav Mehta (2024CSE902) | [ Secure Authenticated Stream ]     |
| Branch: CSE                       |                                     |
|                                   |  +-------------------------------+  |
| Claim 1 — CGPA (up to 4th Sem):   |  | BONAFIDE CERTIFICATE (SYNTH)  |  |
|   Submitted: 7.85   [x] Matches   |  | Name: Aarav Mehta             |  |
|                                   |  | Roll: 2024CSE902              |  |
| Claim 2 — Any Active Backlog?:    |  | CGPA: 7.85                    |  |
|   Submitted: No     [!] MISMATCH  |  | Active Backlog: YES (1)       |  |
|                                   |  +-------------------------------+  |
| Note: Check CGPA & Backlog ONLY.  |  [ Zoom + ] [ Zoom - ] [ Download ] |
|                                   |                                     |
| [!] DISCREPANCY GUARD ACTIVE:     |                                     |
|   Cannot mark VERIFIED while a    |                                     |
|   CGPA/backlog mismatch exists.   |                                     |
|                                   |                                     |
| Discrepancy Reason / Notes *:     |                                     |
| [ Certificate shows active backlog; student entered No.               ] |
|                                   |                                     |
| [ Mark Verified (DISABLED) ]      | <-- Enabled ONLY when both claims   |
|                                   |     match & zero flags remain open  |
| [ Flag Discrepancy ]              |                                     |
| [ Request Supporting Grade Card ] |                                     |
| [ Authorized Correction (Audited) ] -> Gated by Q14; moves to Re-Verify |
+-----------------------------------+-------------------------------------+

--- AUTHORIZED CORRECTION MODAL (Preserves Originals & Audits) ------------
| Field: [ v Any Active Backlog? ]   Old Value: No -> New Value: [ Yes  ] |
| Reason (Mandatory): [ Corrected per uploaded bonafide certificate #12 ] |
| [x] Moves status to PENDING RE-VERIFICATION (Q22 rules apply; never     |
|     bypasses verification or deletes original submitted value)          |
|                                   [ Cancel ] [ Save Audited Correction ]|
+-------------------------------------------------------------------------+
```

**Verification Guard Rules (`§§1.4, 5.5`):**
- While any CGPA or active-backlog discrepancy is detected or flagged, `[ Mark Verified ]` is disabled in the UI **and** rejected by the backend (`400`/`409`) until the discrepancy is resolved via supporting evidence, authorized audited correction (`Q14`) + re-verification (`Q22`), or a documented Faculty Coordinator override (`§7.1`).

### 6.2 Mobile Behavior for Verification & Certificate Inspector (`< 768px`)

```text
+---------------------------------------+
| Verify: Aarav Mehta (2024CSE902)      |
| [!] Discrepancy Guard Active          | <-- Sticky top alert
+---------------------------------------+
| Tabs: [ (1) Claims & Actions ]        | <-- Switches cleanly between
|       [ (2) Bonafide Viewer  ]        |     claims & fit-width PDF view
+---------------------------------------+
| (When Tab 1 active):                  |
|   CGPA: 7.85 [Matches]                |
|   Active Backlog: No [MISMATCH]       |
|   Notes: [ ... ]                      |
|   [ Mark Verified (DISABLED) ]        |
|   [ Flag Discrepancy ]                |
|   [ Request Grade Card ]              |
|   [ Authorized Correction (Q14) ]     |
+---------------------------------------+
```

- On mobile (`< 768px`), the desktop side-by-side split converts to a **2-tab switcher** (`Claims & Actions` vs. `Bonafide Viewer` with pinch-zoom / fit-width PDF rendering) so documents remain legible without squeezing form buttons.

---

## 7. Faculty Coordinator / T&P Officer Wireframes

### 7.1 Verification Override & Approvals (`4.7`, `5.3`, `6.7`)

```text
+-------------------------------------------------------------------------+
| Faculty Coordinator Oversight                                           |
| Tabs: [ Verification Reviews & Overrides ] [ Company/Drive Approvals ]  |
+-------------------------------------------------------------------------+
| Student    | Senior Coord Decision | Discrepancy Note       | Action    |
|------------|-----------------------|------------------------|-----------|
| 2024CSE902 | FLAGGED               | Backlog mismatch       | [Review]  |
+-------------------------------------------------------------------------+
| Faculty Review / Override Panel (PENDING Q05 triggers):                 |
|   Decision: ( ) Approve Senior Decision  ( ) Reject  (o) Override       |
|   Mandatory Reason: [ Verified updated grade card; backlog cleared.   ] |
|                                            [ Submit Recorded Decision ] |
+-------------------------------------------------------------------------+
```

### 7.2 Placement Analytics & Reports (`Stage 10`)

*Strictly separates **Unique Students Placed** vs. **Total Offers**, and **Monthly Stipends** vs. **Annual Full-Time CTC**.*

```text
+-------------------------------------------------------------------------+
| Placement Analytics & Reports                  [ Export Excel Report ]  |
| Filters: [ Season: 2026-27 ] [ Branch: All ] [ Company: All ] [ Type ]  |
+-------------------------------------------------------------------------+
| [ Registered: 420 ] [ Verified: 390 ] [ Unique Placed: 145 ] [ Offers: 178 ]
|                                       ^ Distinct students    ^ Total offers
+-------------------------------------------------------------------------+
| FULL-TIME CTC STATISTICS (LPA)    | INTERNSHIP STIPEND STATS (INR/Month)|
|   Highest: 28.0 LPA               |   Highest: 85,000 / month           |
|   Average: 13.4 LPA               |   Average: 42,000 / month           |
|   Median:  12.0 LPA               |   Median:  40,000 / month           |
|   (Never mixed with stipends)     |   (Offer counting rules PENDING Q30)|
+-------------------------------------------------------------------------+
| Branch-Wise Breakdown Table (Branch | Eligible | Unique Placed | Offers)|
+-------------------------------------------------------------------------+
```

---

## 8. Recruiter / HR Wireframes (`PENDING CONFIRMATION — Q08`)

*Optional portal role. Entire PMS operates without recruiter login; these screens remain gated behind institutional approval (`Q08`).*

```text
+-------------------------------------------------------------------------+
| Recruiter Portal (Gated — PENDING Q08)     Company: CloudWave Labs      |
| Status: [ Approved ]  (If pending: "Awaiting T&P / Faculty verification")|
+-------------------------------------------------------------------------+
| Actions: [ Propose New Job / Drive ]  [ View Shared Applicants ]        |
|          [ Submit Shortlist / Results for T&P Review ]                  |
|-------------------------------------------------------------------------|
| Shared Applicants (Approved Fields Only — Q23 PENDING):                 |
|   Roll No    | Name        | Branch | Verified CGPA | Resume Link       |
|   2024ECE901 | Riya Sharma | ECE    | 8.42          | [ Open Link ]     |
|                                                                         |
| Strictly Excluded: Student bonafide PDFs, private addresses, other cos. |
+-------------------------------------------------------------------------+
```

---

## 9. Super Admin Wireframes

*System-level administration only; excludes routine verification and drive execution.*

```text
+-------------------------------------------------------------------------+
| Super Admin — Accounts, Roles & Audit Logs                              |
| Tabs: [ User Accounts ] [ Roles & Permissions ] [ Settings ] [ Audits ] |
+-------------------------------------------------------------------------+
| User Accounts                                       [ + Create Account ]|
| Email (Synthetic)          | Role(s)          | Status   | Actions      |
|----------------------------|------------------|----------|--------------|
| coord.synth@example.edu    | T&P Coordinator  | ACTIVE   | [Roles][Deact]|
| senior.synth@example.edu   | Senior T&P Coord | ACTIVE   | [Roles][Deact]|
|   (Permission assignment rules & multi-role grants: PENDING Q13)        |
+-------------------------------------------------------------------------+
| Audit Log Viewer (Append-Only — No secrets or certificate file contents)|
| Timestamp           | Actor      | Action            | Target | Reason  |
| 2026-12-13 10:15:00 | fac.synth  | VERIFY_OVERRIDE   | 902    | Cleared |
+-------------------------------------------------------------------------+
```

---

## 10. End-to-End User Flow Maps

1. **Flow 1 — Onboarding & Verification:** `Login (Q02)` -> `Student 4-Step Registration (10 Personal + 8 Academic + 2 Additional Fields + Separate Bonafide -> Review & Confirm)` -> `Read-Only Profile Lock` -> `Senior Coordinator Side-by-Side Review (Discrepancy Guard)` -> `Verify / Flag / Audited Correction + Re-Verification` -> `Faculty Review / Override with Reason` -> `Eligibility Engine Ready`.
2. **Flow 2 — Student Drive Discovery & Application:** `Student Dashboard` -> `Eligible Opportunities (or All Drives with Ineligible Reasons / Pending Verification)` -> `Job Details (Zero HR Contacts)` -> `Apply (Backend Unique + Policy Check)` -> `My Applications Round Timeline` -> `Notifications`.
3. **Flow 3 — Recruiter-Offline Drive Execution (`§§1.2, 5.5`):** `T&P Creates Company & Drive from Emailed JD` -> `Approval Gate (Q05)` -> `Publish` -> `Export Safe Applicant Excel` -> `Receive Emailed Result Sheet` -> `8.3 Intake -> 8.4 Column Map & Roll Match -> 8.5 Preview & Confirm` -> `Sanitized Notices` -> `Analytics`.
4. **Flow 4 — Optional Recruiter Portal (`Q08`):** `Recruiter Registration Request` -> `T&P/Faculty Approval` -> `Propose Drive` -> `View Shared Applicants` -> `Submit Result Sheet for T&P Review`.
5. **Flow 5 — Governance & Boundary Protection:** `Super Admin Account/Role Setup (Q13)` -> `Audit Log Inspection` -> `403 Access Denied on Unauthorized URL/API` + `Loading / Empty / Validation Error States`.

---

## 11. Pending Decisions & Design Assumptions

### Open Decisions Affecting Future UI Stages (`PENDING CONFIRMATION`, `§13`)
- **`Q02` (Task `1.5`, `3.1`):** Login screen SSO vs. Email+Password UI.
- **`Q08` (Task `1.5`, `1.6`, `5.2`):** Whether Recruiter self-registration & portal screens are active in V1.
- **`Q03` (Task `1.6`, `4.8`):** In-portal Correction Request form vs. offline T&P channel notice.
- **`Q05` (Tasks `4.7, 5.3, 6.7`):** Which verifications, companies, and drives require mandatory Faculty Coordinator approval.
- **`Q06`, `Q25`, `Q27`, `Q30`:** Institute offer-cap/tier blocks, sensitive attributes, withdrawal button rules, and declined-offer placement counting.
- **`Q13`–`Q16`, `Q18`–`Q23`:** Conditional staff permissions, allowed upload formats/sizes, shared applicant columns, and re-verification rules.

### Design Assumptions (Non-Binding for Stage 1 Prototyping)
1. **Low-Fidelity Prototype Fidelity:** Exact pixel spacing, color tokens, and typography scale are deferred to Task `1.2`.
2. **Responsive Breakpoints (`Task 1.8`):** Desktop (`>= 1024px`) fixed sidebar, Tablet (`768px–1023px`) collapsible icon rail/drawer + 2-column KPIs + horizontal table scroll, and Mobile (`< 768px`) hamburger drawer + stacked cards / tabbed verification viewer + sticky confirmation footers.
3. **Neutral Identity:** Uses `"Placement Management Portal"` until NIT Delhi branding authorization (`Q32`).
