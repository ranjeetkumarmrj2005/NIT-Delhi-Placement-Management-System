/** Approved PMS user roles (UI preview & configuration keys only; backend enforces real RBAC in Stage 3). */
export type UserRole =
  | 'student'
  | 'tnp_coordinator'
  | 'senior_coordinator'
  | 'faculty_coordinator'
  | 'recruiter'
  | 'super_admin';

/** Icon keys mapped cleanly to Lucide icons inside SidebarNav. */
export type NavIconKey =
  | 'dashboard'
  | 'profile'
  | 'eligible'
  | 'drives'
  | 'applications'
  | 'notifications'
  | 'companies'
  | 'excel'
  | 'announcements'
  | 'reports'
  | 'verification'
  | 'corrections'
  | 'overrides'
  | 'approvals'
  | 'auditSummary'
  | 'proposeDrive'
  | 'sharedApplicants'
  | 'submitResults'
  | 'users'
  | 'roles'
  | 'settings'
  | 'auditLogs';

export interface NavItem {
  id: string;
  label: string;
  icon: NavIconKey;
  summary: string;
}

export interface RoleNavigationConfig {
  role: UserRole;
  roleLabel: string;
  previewPersonaName: string;
  defaultNavId: string;
  /** Plain-English notice for optional or policy-pending workspaces (never shows internal question IDs). */
  optionalNotice?: string;
  items: readonly NavItem[];
}
