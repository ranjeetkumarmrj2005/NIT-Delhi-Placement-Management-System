# Placement Management System (PMS) — Architecture & Development Baseline

> **Independent Project Notice:** This is an independent software development and portfolio project designed around campus Training & Placement (T&P) workflows for the National Institute of Technology Delhi (NIT Delhi). It is **not** officially endorsed, hosted, or deployed by NIT Delhi, and no official institutional logos or branding are used without formal authorization.

---

## Overview

This repository implements a centralized, web-based **Placement Management System (PMS)** engineered to replace fragmented manual placement coordination (Google Forms, Google Sheets, WhatsApp groups, emails, and ad-hoc spreadsheets) with a single role-based platform covering the full recruitment lifecycle—from student onboarding and document verification to drive publishing, automatic eligibility checks, applications, multi-round shortlisting, notifications, and placement analytics.

For the full stakeholder narrative and lifecycle overview, see [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md).

### Core Product Principles (`CONFIRMED`)
- **T&P Cell as Central Authority:** T&P retains control over approvals, drive publication, and official student communication.
- **Full Recruiter-Offline Support:** External recruiters may optionally use the portal (if approved), **but every recruitment drive must work end-to-end even when recruiters communicate exclusively via email and spreadsheets**.
- **Strict Privacy Boundaries:** Student profiles lock upon submission, academic certificates stay private behind backend authorization checks, and recruiter HR contact details are excluded from all student-facing outputs.
- **No Hardcoded Institutional Rules:** Placement policies (offer caps, dream tiers, withdrawal rules) remain configurable and `PENDING CONFIRMATION` until formally approved.

---

## Current Project Status

- **Active Stage:** **Stage 0 — Completed (`0.1`–`0.10`)**; ready for **Stage 1** UI/UX review (no application code, packages, or database tables have been created yet).
- **Completed Tasks:** `0.1` (Requirements), `0.2` (Open Questions Register), `0.3` (Technology Stack), `0.4` (Modular Monolith Architecture), `0.5` (Folder Skeleton), `0.6` (Local Environment Setup), `0.7` (Git & Public GitHub Setup), `0.8` (`AGENTS.md` Multi-Agent Rules), `0.9` (Baseline Project Documentation), `0.10` (Development Roadmap Approved — covering sequence and currently confirmed scope).
- **Next Scheduled Task:** Stage 1, Task `1.1` (UI wireframes/layouts, pending owner approval to begin).
- **Authoritative Status & History:** See [NIT_DELHI_PMS_DEVELOPMENT_PLAN.md](NIT_DELHI_PMS_DEVELOPMENT_PLAN.md) (`§14`) and [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md).

---

## Approved Technology Stack & Architecture

| Layer | Confirmed Choice | Notes |
| :--- | :--- | :--- |
| **Frontend** | React + Vite + Tailwind CSS + TypeScript | Six role-specific dashboards and reusable UI components (`frontend/`). |
| **Backend** | Node.js + Express + TypeScript | **Modular monolith** organized into 12 feature modules (`backend/src/modules/`). |
| **Database** | PostgreSQL | Local baseline verified on **PostgreSQL 19.0** (`§4.1`, `DEVELOPMENT_LOG.md` Task `0.6`). Prisma ORM is `PROPOSED` pending Stage 2 compatibility verification. |
| **Sessions & CSRF** | PostgreSQL-backed server-side sessions (`CONFIRMED` preference) | `HttpOnly` session cookies over HTTPS + session-bound CSRF protection (`§4.2`). Institutional SSO vs. email/password remains `PENDING CONFIRMATION` (`Q02`). |

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the module map, 8-step request security pipeline, workflow traces, and open-decision dependencies.

---

## Local Development Prerequisites (Stage 0 Baseline)

Verified on Windows (`Task 0.6`):
- **Node.js:** `v24.18.0` (Node 24 LTS baseline) & **npm** `11.16.0`
- **Git:** `2.56.0+`
- **PostgreSQL:** `19.0` running locally on `localhost:5432`

*(Application dependencies and database schemas will be introduced progressively starting in Stages `1` and `2`.)*

---

## Repository Structure

```text
Placement_Project/
├── NIT_DELHI_PMS_DEVELOPMENT_PLAN.md  # Authoritative master plan, requirements, Q01-Q33, checklist
├── DEVELOPMENT_LOG.md                 # Chronological log of approved tasks and verification results
├── AGENTS.md                          # Permanent multi-agent rules (Codex & Antigravity Hydrogen)
├── .gitignore                         # Blocks .env*, node_modules/, builds, logs, private storage/docs
├── README.md                          # Project entry point (this file)
├── docs/                              # Baseline project documentation (Task 0.9)
├── frontend/                          # React + Vite + Tailwind + TS workspace (populated in Stage 1)
└── backend/                           # Express modular monolith workspace (populated in Stage 2)
```

---

## Documentation Index

| Document | Purpose |
| :--- | :--- |
| [NIT_DELHI_PMS_DEVELOPMENT_PLAN.md](NIT_DELHI_PMS_DEVELOPMENT_PLAN.md) | Authoritative master specification, requirements, open questions (`Q02`–`Q33`), and `§14` checklist |
| [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md) | Audit trail of completed tasks, approvals, and verification outputs |
| [AGENTS.md](AGENTS.md) | 17 permanent rules governing Codex and Antigravity agents |
| [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md) | Vision, manual workflow pain points, lifecycle phases, and key risks |
| [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) | `CONFIRMED`, `PROPOSED`, and `PENDING CONFIRMATION` requirements & `Q02`–`Q33` summary |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Stage `0`–`12` development roadmap and one-task-at-a-time workflow |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Modular monolith design, folder layout, 12 modules, security pipeline, and workflow traces |
| [docs/USER_ROLES_AND_PERMISSIONS.md](docs/USER_ROLES_AND_PERMISSIONS.md) | Six user roles, preliminary RBAC matrix, privacy rules, and pending authorization decisions |

---

## Security, Privacy & Synthetic Data Policy

1. **Backend-Enforced Access Control:** Every protected API endpoint enforces authentication, RBAC permissions, and record ownership on the server—UI visibility is never a security boundary (`AGENTS.md` Rule 14).
2. **Public Repository Safety:** Only synthetic data is used during development and testing. Credentials, `.env` files, API keys, real student records, bonafide certificates, resumes, and confidential recruiter contacts must never be committed (`AGENTS.md` Rule 15, [`.gitignore`](.gitignore)).
3. **One Task at a Time:** Development follows Stages `0`–`12` sequentially with explicit owner review and verification before closing each task (`AGENTS.md` Rules 4, 6, 10–12).
