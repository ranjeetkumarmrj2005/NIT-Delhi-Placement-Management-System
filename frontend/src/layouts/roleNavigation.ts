import type {
  NavItem,
  RoleNavigationConfig,
  UserRole,
} from '../types/navigation';

/**
 * Ordered list of all six approved PMS roles aligned with docs/USER_ROLES_AND_PERMISSIONS.md.
 */
export const USER_ROLES: readonly UserRole[] = [
  'student',
  'tnp_coordinator',
  'senior_coordinator',
  'faculty_coordinator',
  'recruiter',
  'super_admin',
] as const;

/**
 * Centralized role-navigation matrix matching docs/UI_WIREFRAMES.md Section 3.
 *
 * Pending policy alignment (kept unresolved until institutional confirmation):
 * - Q08: External Recruiter / HR self-service rollout remains optional; T&P retains full drive operations.
 * - Q13: Faculty Coordinator user-management remains excluded from sidebar; User Accounts & Roles stay under Super Admin.
 * - Q14: Certificate verification & post-submission corrections stay under Senior / Faculty roles, not T&P Coordinator.
 */
export const ROLE_NAVIGATION: Record<UserRole, RoleNavigationConfig> = {
  student: {
    role: 'student',
    roleLabel: 'Student',
    previewPersonaName: 'Riya Sharma',
    defaultNavId: 'dashboard',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'dashboard',
        summary:
          'Overview of your profile verification status, eligible drives, and recent placement notices.',
      },
      {
        id: 'profile',
        label: 'My Profile (Locked)',
        icon: 'profile',
        summary:
          'Read-only view of your submitted personal, academic, and bonafide verification details.',
      },
      {
        id: 'eligible-opportunities',
        label: 'Eligible Opportunities',
        icon: 'eligible',
        summary:
          'Recruitment drives you currently meet verified academic and company criteria for.',
      },
      {
        id: 'all-drives',
        label: 'All Drives',
        icon: 'drives',
        summary:
          'Browse published drives with clear explanations of eligibility or pending verification.',
      },
      {
        id: 'my-applications',
        label: 'My Applications',
        icon: 'applications',
        summary:
          'Track submitted applications, shortlists, assessment rounds, and final outcomes.',
      },
      {
        id: 'notifications',
        label: 'Notifications',
        icon: 'notifications',
        summary:
          'Placement announcements, round updates, and official cell notices.',
      },
    ],
  },
  tnp_coordinator: {
    role: 'tnp_coordinator',
    roleLabel: 'T&P Coordinator',
    previewPersonaName: 'Arjun Verma',
    defaultNavId: 'dashboard',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'dashboard',
        summary:
          'Daily summary of active companies, upcoming drive deadlines, and applicant operations.',
      },
      {
        id: 'companies',
        label: 'Companies',
        icon: 'companies',
        summary:
          'Create and maintain company records and authorized operational contacts.',
      },
      {
        id: 'recruitment-drives',
        label: 'Recruitment Drives',
        icon: 'drives',
        summary:
          'Create drives, configure selection rounds, and manage drive schedules.',
      },
      {
        id: 'applicants-excel',
        label: 'Applicants & Excel Import/Export',
        icon: 'excel',
        summary:
          'Filter drive applicants, export sheets, and upload shortlist or round results with preview.',
      },
      {
        id: 'announcements',
        label: 'Announcements',
        icon: 'announcements',
        summary:
          'Publish job announcements and placement updates cleanly to students.',
      },
      {
        id: 'operational-reports',
        label: 'Operational Reports',
        icon: 'reports',
        summary:
          'View drive-level applicant counts and placement operational progress.',
      },
      {
        id: 'notifications',
        label: 'Notifications',
        icon: 'notifications',
        summary:
          'Operational alerts and scheduled recruitment activity reminders.',
      },
    ],
  },
  senior_coordinator: {
    role: 'senior_coordinator',
    roleLabel: 'Senior T&P Coordinator',
    previewPersonaName: 'Ananya Nair',
    defaultNavId: 'dashboard',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'dashboard',
        summary:
          'Track pending student verifications, flagged discrepancies, and operational tasks.',
      },
      {
        id: 'verification-queue',
        label: 'Verification Queue',
        icon: 'verification',
        summary:
          'Inspect uploaded bonafide certificates and verify CGPA and active backlog claims.',
      },
      {
        id: 'student-corrections',
        label: 'Student Corrections',
        icon: 'corrections',
        summary:
          'Apply authorized post-submission corrections while preserving original records in audit history.',
      },
      {
        id: 'companies',
        label: 'Companies',
        icon: 'companies',
        summary:
          'Manage company profiles and recruitment records alongside T&P operations.',
      },
      {
        id: 'recruitment-drives',
        label: 'Recruitment Drives',
        icon: 'drives',
        summary:
          'Configure recruitment drives, eligibility criteria, and round stages.',
      },
      {
        id: 'applicants-results',
        label: 'Applicants & Results',
        icon: 'excel',
        summary:
          'Review applicants, upload shortlists, and record recruitment round outcomes.',
      },
      {
        id: 'notifications',
        label: 'Notifications',
        icon: 'notifications',
        summary:
          'Verification follow-ups and coordinator workflow notifications.',
      },
    ],
  },
  faculty_coordinator: {
    role: 'faculty_coordinator',
    roleLabel: 'Faculty Coordinator / TPO',
    previewPersonaName: 'Dr. Kavita Rao',
    defaultNavId: 'dashboard',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'dashboard',
        summary:
          'Institutional placement oversight across approvals, verifications, and season outcomes.',
      },
      {
        id: 'verification-overrides',
        label: 'Verification Reviews & Overrides',
        icon: 'overrides',
        summary:
          'Review flagged student records and approve, reject, or override decisions with recorded reasons.',
      },
      {
        id: 'company-drive-approvals',
        label: 'Company & Drive Approvals',
        icon: 'approvals',
        summary:
          'Review company registrations and job postings requiring faculty approval.',
      },
      {
        id: 'analytics-reports',
        label: 'Analytics & Reports',
        icon: 'reports',
        summary:
          'View placement metrics separating unique placed students, total offers, stipends, and full-time CTC.',
      },
      {
        id: 'coordinator-audit',
        label: 'Coordinator Audit Summary',
        icon: 'auditSummary',
        summary:
          'Inspect recorded verification decisions, data corrections, and override history.',
      },
      {
        id: 'notifications',
        label: 'Notifications',
        icon: 'notifications',
        summary:
          'Approval requests and institutional oversight updates.',
      },
    ],
  },
  recruiter: {
    role: 'recruiter',
    roleLabel: 'Recruiter / HR',
    previewPersonaName: 'Siddharth Menon',
    defaultNavId: 'dashboard',
    optionalNotice:
      'Optional external portal preview — recruiter self-service rollout and approval policies are pending confirmation.',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'dashboard',
        summary:
          'View company approval status, proposed recruitment drives, and shared applicant summaries.',
      },
      {
        id: 'company-profile',
        label: 'Company Profile',
        icon: 'companies',
        summary:
          'Maintain company details and recruiter contact information for T&P review.',
      },
      {
        id: 'propose-drive',
        label: 'Propose Drive',
        icon: 'proposeDrive',
        summary:
          'Submit draft job roles, compensation, and proposed criteria for T&P approval.',
      },
      {
        id: 'shared-applicants',
        label: 'Shared Applicants',
        icon: 'sharedApplicants',
        summary:
          'View applicant lists explicitly shared by T&P for your approved drives.',
      },
      {
        id: 'submit-results',
        label: 'Submit Results',
        icon: 'submitResults',
        summary:
          'Submit shortlisted candidates and round outcomes for placement office processing.',
      },
    ],
  },
  super_admin: {
    role: 'super_admin',
    roleLabel: 'Super Admin',
    previewPersonaName: 'Vikram Malhotra',
    defaultNavId: 'dashboard',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'dashboard',
        summary:
          'System health, account activity, and security administration overview.',
      },
      {
        id: 'user-accounts',
        label: 'User Accounts',
        icon: 'users',
        summary:
          'Create, activate, deactivate, and manage platform user accounts.',
      },
      {
        id: 'roles-permissions',
        label: 'Roles & Permissions',
        icon: 'roles',
        summary:
          'Manage role definitions and system-level access assignments.',
      },
      {
        id: 'system-settings',
        label: 'System Settings',
        icon: 'settings',
        summary:
          'Configure placement season metadata and platform-wide operational settings.',
      },
      {
        id: 'audit-logs',
        label: 'Audit Logs',
        icon: 'auditLogs',
        summary:
          'Inspect immutable system-wide login, permission, and administrative audit trails.',
      },
    ],
  },
};

export function isValidUserRole(value: string | null | undefined): value is UserRole {
  return typeof value === 'string' && USER_ROLES.includes(value as UserRole);
}

/**
 * Safely returns navigation configuration for a valid role, or null for unknown/unassigned roles (fail-closed).
 */
export function getRoleNavigation(
  role: string | null | undefined,
): RoleNavigationConfig | null {
  if (!isValidUserRole(role)) {
    return null;
  }
  return ROLE_NAVIGATION[role];
}

/**
 * Resolves the requested nav item for a role, falling back to the role's default item if missing.
 */
export function resolveActiveNavItem(
  config: RoleNavigationConfig | null | undefined,
  activeItemId: string | null | undefined,
): NavItem | null {
  if (!config || config.items.length === 0) {
    return null;
  }

  const matched = activeItemId
    ? config.items.find((item) => item.id === activeItemId)
    : undefined;
  if (matched) {
    return matched;
  }

  return (
    config.items.find((item) => item.id === config.defaultNavId) ??
    config.items[0]
  );
}
