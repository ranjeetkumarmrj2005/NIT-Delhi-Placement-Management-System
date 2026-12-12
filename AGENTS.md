# Multi-Agent Development Rules

This project is developed using Codex and Antigravity (Gemini 4 Hydrogen) agents.

1. `NIT_DELHI_PMS_DEVELOPMENT_PLAN.md` is the authoritative source for approved requirements, architecture, and task status.
2. `DEVELOPMENT_LOG.md` records completed changes and approvals.
3. Read both files before beginning or resuming any task.
4. Only the project owner can approve new decisions, scope changes, or task completion.
5. Never override a CONFIRMED requirement or convert a PENDING CONFIRMATION decision into an approved decision without authorization.
6. Work on only one approved task at a time.
7. Never assume another agent's conversation history is available.
8. Before editing, inspect the current files and Git changes.
9. Never overwrite another agent's unreviewed changes.
10. After each task, report modified files, validation results, and unresolved issues.
11. Do not begin the next task automatically.
12. Prefer a reviewed Git commit after each completed task.
13. Follow the approved technology stack and modular monolith architecture. Do not introduce new frameworks, dependencies, or architectural patterns without project-owner approval.
14. Enforce authentication and role-based authorization on the backend. Frontend visibility controls must never be treated as security boundaries.
15. Never commit credentials, `.env` files, API keys, real student records, bonafide certificates, resumes, or confidential recruiter information. Use synthetic data during development.
16. Before committing, inspect the Git diff and verify that only approved changes are included. Never push to GitHub without explicit project-owner approval.
17. Do not assume unresolved institutional policies. Preserve decisions marked PENDING CONFIRMATION and request clarification before implementing dependent functionality.
