import type { UserRole } from '../../types/navigation';
import { FacultyCoordinatorDashboard } from './FacultyCoordinatorDashboard';
import { RecruiterDashboard } from './RecruiterDashboard';
import { SeniorCoordinatorDashboard } from './SeniorCoordinatorDashboard';
import { StudentDashboard } from './StudentDashboard';
import { SuperAdminDashboard } from './SuperAdminDashboard';
import { TnpCoordinatorDashboard } from './TnpCoordinatorDashboard';
import {
  SYNTHETIC_FACULTY_COORDINATOR_DASHBOARD,
  SYNTHETIC_RECRUITER_DASHBOARD,
  SYNTHETIC_SENIOR_COORDINATOR_DASHBOARD,
  SYNTHETIC_STUDENT_DASHBOARD,
  SYNTHETIC_SUPER_ADMIN_DASHBOARD,
  SYNTHETIC_TNP_COORDINATOR_DASHBOARD,
} from './syntheticDashboardData';

export interface RoleDashboardPreviewProps {
  role: UserRole;
  onNavigateSection?: (navItemId: string) => void;
}

/**
 * Renders the synthetic preview dashboard for the active Stage 1 development role.
 * Production builds exclude this helper via the DevPreviewHost build boundary.
 */
export function RoleDashboardPreview({
  role,
  onNavigateSection,
}: RoleDashboardPreviewProps) {
  switch (role) {
    case 'student':
      return (
        <StudentDashboard
          data={SYNTHETIC_STUDENT_DASHBOARD}
          onNavigateSection={onNavigateSection}
        />
      );
    case 'tnp_coordinator':
      return (
        <TnpCoordinatorDashboard
          data={SYNTHETIC_TNP_COORDINATOR_DASHBOARD}
          onNavigateSection={onNavigateSection}
        />
      );
    case 'senior_coordinator':
      return (
        <SeniorCoordinatorDashboard
          data={SYNTHETIC_SENIOR_COORDINATOR_DASHBOARD}
          onNavigateSection={onNavigateSection}
        />
      );
    case 'faculty_coordinator':
      return (
        <FacultyCoordinatorDashboard
          data={SYNTHETIC_FACULTY_COORDINATOR_DASHBOARD}
          onNavigateSection={onNavigateSection}
        />
      );
    case 'recruiter':
      return (
        <RecruiterDashboard
          data={SYNTHETIC_RECRUITER_DASHBOARD}
          onNavigateSection={onNavigateSection}
        />
      );
    case 'super_admin':
      return (
        <SuperAdminDashboard
          data={SYNTHETIC_SUPER_ADMIN_DASHBOARD}
          onNavigateSection={onNavigateSection}
        />
      );
  }
}
