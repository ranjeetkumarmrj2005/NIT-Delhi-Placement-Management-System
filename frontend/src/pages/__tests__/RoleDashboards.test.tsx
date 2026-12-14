import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App, { SignedOutWorkspace } from '../../App';
import {
  FacultyCoordinatorDashboard,
  RecruiterDashboard,
  SeniorCoordinatorDashboard,
  StudentDashboard,
  SuperAdminDashboard,
  TnpCoordinatorDashboard,
} from '../dashboards';
import {
  SYNTHETIC_FACULTY_COORDINATOR_DASHBOARD,
  SYNTHETIC_RECRUITER_DASHBOARD,
  SYNTHETIC_SENIOR_COORDINATOR_DASHBOARD,
  SYNTHETIC_STUDENT_DASHBOARD,
  SYNTHETIC_SUPER_ADMIN_DASHBOARD,
  SYNTHETIC_TNP_COORDINATOR_DASHBOARD,
} from '../dashboards/syntheticDashboardData';

describe('Stage 1 Task 1.6 Role-Specific Dashboards', () => {
  it('renders StudentDashboard with verification state, compensation units, C1/C2 trial, 8/4 layout, and zero HR contacts', () => {
    const { container } = render(<App initialPreviewRole="student" />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Welcome, Riya Sharma' }),
    ).toBeInTheDocument();
    // Controlled C1 (#F1F5F9) + C2 (font-sans tabular-nums) trial active on Student dashboard
    expect(container.querySelector('.min-h-screen.bg-\\[\\#F1F5F9\\]')).not.toBeNull();
    expect(screen.getByText('8.42')).toHaveClass('font-sans', 'tabular-nums');
    expect(
      screen.getByText(/Submitted profile verified & read-only:/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Browse Eligible' }),
    ).toBeInTheDocument();

    const opportunitiesHeading = screen.getByRole('heading', {
      level: 2,
      name: 'Eligible Opportunities',
    });
    const updatesHeading = screen.getByRole('heading', {
      level: 2,
      name: 'Recent Placement Updates',
    });
    const opportunitiesCard = opportunitiesHeading.closest('section');
    const updatesCard = updatesHeading.closest('section');
    expect(opportunitiesCard).toHaveClass('lg:col-span-8');
    expect(updatesCard).toHaveClass('lg:col-span-4');
    expect(opportunitiesCard?.parentElement).toHaveClass(
      'lg:grid-cols-12',
      'lg:items-start',
    );

    expect(screen.getByText('4 days left • Dec 18, 2026')).toBeInTheDocument();
    expect(screen.getByText('Closes Dec 21, 2026')).toBeInTheDocument();
    expect(screen.getByText('Yesterday')).toBeInTheDocument();
    expect(screen.getByText('INR 45,000 / month')).toBeInTheDocument();
    expect(screen.getByText('12.0 LPA (Annual CTC)')).toBeInTheDocument();
    expect(
      screen.getByText(/Company announcements exclude private HR contact details/i),
    ).toBeInTheDocument();

    // Must never expose private HR contact info or internal Qxx IDs
    expect(screen.queryByText(/recruiting\.hr@example\.com/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\bQ\d{2}\b/)).not.toBeInTheDocument();
  });

  it('switches across all 6 role dashboards cleanly via RolePreviewSwitcher and isolates C1/C2 trial to Student and Senior', () => {
    const { container } = render(<App />);

    // Student starts with controlled C1 trial canvas (#F1F5F9)
    expect(container.querySelector('.min-h-screen.bg-\\[\\#F1F5F9\\]')).not.toBeNull();

    function selectPreviewRole(roleValue: string) {
      fireEvent.click(screen.getByRole('button', { name: 'Dev Preview' }));
      fireEvent.change(
        screen.getByLabelText('Preview workspace role (development only)'),
        { target: { value: roleValue } },
      );
      expect(
        screen.queryByText('Development Preview — Not Authentication'),
      ).not.toBeInTheDocument();
    }

    // T&P Coordinator -> C1 (#F1F5F9), C2 (sans KPIs), 8/4 layout + hybrid sources without certificate verification queue
    selectPreviewRole('tnp_coordinator');
    expect(container.querySelector('.min-h-screen.bg-\\[\\#F1F5F9\\]')).not.toBeNull();
    expect(screen.getByText('312')).toHaveClass('font-sans', 'tabular-nums');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Placement Operations Dashboard',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('4 days left • Dec 18, 2026')).toBeInTheDocument();
    expect(screen.getAllByText('T&P Direct').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Recruiter Request').length).toBeGreaterThan(0);
    expect(
      screen.queryByText('Academic Verification Queue'),
    ).not.toBeInTheDocument();
    const drivesCard = screen
      .getByRole('heading', { level: 2, name: 'Active Recruitment Drives' })
      .closest('section');
    const companiesCard = screen
      .getByRole('heading', { level: 2, name: 'Hybrid Company Records' })
      .closest('section');
    expect(drivesCard).toHaveClass('lg:col-span-8');
    expect(companiesCard).toHaveClass('lg:col-span-4');
    expect(drivesCard?.parentElement).toHaveClass(
      'lg:grid-cols-12',
      'lg:items-start',
    );

    // Senior T&P Coordinator -> C1 (#F1F5F9), C2 (sans KPIs), 8/4 layout + discrepancy guard
    selectPreviewRole('senior_coordinator');
    expect(container.querySelector('.min-h-screen.bg-\\[\\#F1F5F9\\]')).not.toBeNull();
    expect(screen.getByText('18')).toHaveClass('font-sans', 'tabular-nums');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Verification & Operations Dashboard',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Discrepancy Guard Rule Active'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Pending verification until discrepancy is resolved'),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Blocked from eligibility/i)).not.toBeInTheDocument();
    const queueCard = screen
      .getByRole('heading', { level: 2, name: 'Academic Verification Queue' })
      .closest('section');
    const correctionsCard = screen
      .getByRole('heading', { level: 2, name: 'Recent Audited Corrections' })
      .closest('section');
    expect(queueCard).toHaveClass('lg:col-span-8');
    expect(correctionsCard).toHaveClass('lg:col-span-4');
    expect(queueCard?.parentElement).toHaveClass(
      'lg:grid-cols-12',
      'lg:items-start',
    );

    // Faculty Coordinator -> C1 (#F1F5F9), C2 (sans KPIs), 7/5 oversight-first layout + separated metrics
    selectPreviewRole('faculty_coordinator');
    expect(container.querySelector('.min-h-screen.bg-\\[\\#F1F5F9\\]')).not.toBeNull();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Faculty Oversight & Analytics Dashboard',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('Unique Students Placed')).toBeInTheDocument();
    expect(
      screen.getByText('Distinct placed students (final counting rules pending)'),
    ).toBeInTheDocument();
    expect(screen.queryByText(/>= 1 offer/i)).not.toBeInTheDocument();
    expect(screen.getByText('145')).toBeInTheDocument();
    expect(screen.getByText('145')).toHaveClass('font-sans', 'tabular-nums');
    expect(screen.getByText('Total Offers Recorded')).toBeInTheDocument();
    expect(screen.getByText('178')).toBeInTheDocument();
    expect(
      screen.getByText('Full-Time CTC Statistics (Annual LPA)'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Internship Stipend Statistics (Monthly INR)'),
    ).toBeInTheDocument();
    expect(screen.getByText('28.0 LPA')).toBeInTheDocument();
    expect(screen.getByText('28.0 LPA')).toHaveClass(
      'whitespace-nowrap',
      'tabular-nums',
    );
    expect(screen.getByText('INR 85,000 / month')).toBeInTheDocument();
    expect(screen.getByText('INR 85,000 / month')).toHaveClass(
      'whitespace-nowrap',
      'tabular-nums',
    );
    const oversightCard = screen
      .getByRole('heading', { level: 2, name: 'Oversight & Approval Queue' })
      .closest('section');
    const activityCard = screen
      .getByRole('heading', { level: 2, name: 'Coordinator Audit Activity' })
      .closest('section');
    expect(oversightCard).toHaveClass('lg:col-span-7');
    expect(activityCard).toHaveClass('lg:col-span-5');
    expect(oversightCard?.parentElement).toHaveClass(
      'lg:grid-cols-12',
      'lg:items-start',
    );

    // Recruiter / HR -> C1 (#F1F5F9), C2 (sans KPIs), pending prioritizes proposed drives & keeps applicants locked
    selectPreviewRole('recruiter');
    expect(container.querySelector('.min-h-screen.bg-\\[\\#F1F5F9\\]')).not.toBeNull();
    expect(screen.getByText('In Review')).toHaveClass('font-sans', 'tabular-nums');
    expect(
      screen.getByRole('heading', { level: 1, name: 'CloudWave Labs' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Optional Portal Preview — Institutional Approval Required',
      ),
    ).toBeInTheDocument();
    expect(screen.getByText('Shared Applicants Summary')).toBeInTheDocument();
    expect(
      screen.getByText('Shared applicants locked until approval'),
    ).toBeInTheDocument();
    expect(screen.queryByText(/bonafide_901\.pdf/i)).not.toBeInTheDocument();
    expect(
      screen
        .getByRole('heading', { level: 2, name: 'Proposed Recruitment Drives' })
        .closest('section'),
    ).toHaveClass('lg:order-1', 'lg:col-span-7');
    expect(
      screen
        .getByRole('heading', { level: 2, name: 'Shared Applicants Summary' })
        .closest('section'),
    ).toHaveClass('lg:order-2', 'lg:col-span-5');

    // Super Admin -> C1 (#F1F5F9), C2 (sans KPIs), 7/5 account & audit governance only
    selectPreviewRole('super_admin');
    expect(container.querySelector('.min-h-screen.bg-\\[\\#F1F5F9\\]')).not.toBeNull();
    expect(screen.getByText('438')).toHaveClass('font-sans', 'tabular-nums');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'System Administration Dashboard',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('Recent Platform Accounts')).toBeInTheDocument();
    expect(
      screen.getByText('System Audit Trail (Append-Only)'),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Academic Verification Queue'),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/\bQ\d{2}\b/)).not.toBeInTheDocument();
    const accountsCard = screen
      .getByRole('heading', { level: 2, name: 'Recent Platform Accounts' })
      .closest('section');
    const auditCard = screen
      .getByRole('heading', {
        level: 2,
        name: 'System Audit Trail (Append-Only)',
      })
      .closest('section');
    expect(accountsCard).toHaveClass('lg:col-span-7');
    expect(auditCard).toHaveClass('lg:col-span-5');
    expect(accountsCard?.parentElement).toHaveClass(
      'lg:grid-cols-12',
      'lg:items-start',
    );
  });

  it('navigates cleanly from dashboard action buttons to sidebar destinations and back to Dashboard', () => {
    render(<App initialPreviewRole="student" />);

    fireEvent.click(
      screen.getByRole('button', { name: 'View Locked Profile' }),
    );
    expect(
      screen.getByRole('heading', { level: 1, name: 'My Profile (Locked)' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Section Not Yet Active')).toBeInTheDocument();
    expect(screen.getByText('Coming Soon')).toBeInTheDocument();

    const primaryNav = screen.getByRole('navigation', {
      name: 'Primary navigation',
    });
    expect(
      within(primaryNav).getByRole('button', { name: 'My Profile (Locked)' }),
    ).toHaveAttribute('aria-current', 'page');

    fireEvent.click(
      screen.getByRole('button', { name: 'Return to Dashboard' }),
    );
    expect(
      screen.getByRole('heading', { level: 1, name: 'Welcome, Riya Sharma' }),
    ).toBeInTheDocument();
  });

  it('renders clean EmptyState views across all six dashboards when lists are empty', () => {
    const { rerender } = render(
      <StudentDashboard
        data={{
          ...SYNTHETIC_STUDENT_DASHBOARD,
          verificationStatus: 'pending',
          eligibleOpportunities: [],
          recentNotices: [],
        }}
      />,
    );
    expect(
      screen.getByText('Academic Verification In Progress'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('No eligible opportunities yet'),
    ).toBeInTheDocument();
    expect(screen.getByText('No recent notices')).toBeInTheDocument();

    rerender(
      <TnpCoordinatorDashboard
        data={{
          ...SYNTHETIC_TNP_COORDINATOR_DASHBOARD,
          drives: [],
          companies: [],
        }}
      />,
    );
    expect(screen.getByText('No active recruitment drives')).toBeInTheDocument();
    expect(screen.getByText('No company records yet')).toBeInTheDocument();

    rerender(
      <SeniorCoordinatorDashboard
        data={{
          ...SYNTHETIC_SENIOR_COORDINATOR_DASHBOARD,
          verificationQueue: [],
          recentCorrections: [],
        }}
      />,
    );
    expect(
      screen.getByText('Verification queue is clear'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('No recent corrections recorded'),
    ).toBeInTheDocument();

    rerender(
      <FacultyCoordinatorDashboard
        data={{
          ...SYNTHETIC_FACULTY_COORDINATOR_DASHBOARD,
          oversightQueue: [],
          coordinatorActivity: [],
        }}
      />,
    );
    expect(
      screen.getByText('No pending oversight actions'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('No coordinator activity logged'),
    ).toBeInTheDocument();

    rerender(
      <RecruiterDashboard
        data={{
          ...SYNTHETIC_RECRUITER_DASHBOARD,
          approvalStatus: 'approved',
          proposedDrives: [],
          sharedApplicants: [],
        }}
      />,
    );
    expect(screen.getByText('No proposed drives yet')).toBeInTheDocument();
    expect(screen.getByText('No applicants shared yet')).toBeInTheDocument();

    rerender(
      <SuperAdminDashboard
        data={{
          ...SYNTHETIC_SUPER_ADMIN_DASHBOARD,
          recentAccounts: [],
          auditEvents: [],
        }}
      />,
    );
    expect(screen.getByText('No user accounts listed')).toBeInTheDocument();
    expect(screen.getByText('No audit events recorded')).toBeInTheDocument();
  });

  it('keeps production SignedOutWorkspace completely isolated from dashboard previews and synthetic fixtures', () => {
    render(<SignedOutWorkspace />);

    expect(
      screen.queryByRole('button', { name: 'Dev Preview' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Workspace Access Pending',
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Welcome, Riya Sharma'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Placement Operations Dashboard'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('System Administration Dashboard'),
    ).not.toBeInTheDocument();
    expect(screen.queryByText('Apex Systems Pvt. Ltd.')).not.toBeInTheDocument();
  });

  it('blocks applicant details for pending recruiters even if props carry rows, and unlocks them when approved', () => {
    const onNavigate = vi.fn();
    const defensivePropsWithApplicants = {
      ...SYNTHETIC_RECRUITER_DASHBOARD,
      approvalStatus: 'pending_review' as const,
      sharedApplicantsCount: 24,
      pendingResultSubmissionsCount: 2,
      sharedApplicants: [
        {
          id: 'app-1',
          rollNumber: '2024ECE901',
          studentName: 'Riya Sharma',
          branch: 'ECE',
          verifiedCgpa: '8.42',
          resumeAvailable: true,
        },
      ],
    };

    const { rerender } = render(
      <RecruiterDashboard
        data={defensivePropsWithApplicants}
        onNavigateSection={onNavigate}
      />,
    );

    expect(
      screen.getByText('Shared applicants locked until approval'),
    ).toBeInTheDocument();
    expect(screen.getByText('Access Locked')).toBeInTheDocument();
    expect(screen.queryByText('Riya Sharma')).not.toBeInTheDocument();
    expect(screen.queryByText('2024ECE901')).not.toBeInTheDocument();
    expect(screen.queryByText('24')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'View List' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Submit Results' }),
    ).toBeDisabled();

    rerender(
      <RecruiterDashboard
        data={{
          ...defensivePropsWithApplicants,
          approvalStatus: 'approved',
        }}
        onNavigateSection={onNavigate}
      />,
    );

    expect(screen.getByText('Riya Sharma')).toBeInTheDocument();
    expect(screen.getByText('2024ECE901')).toBeInTheDocument();
    expect(screen.getByText('24')).toBeInTheDocument();
    expect(
      screen
        .getByRole('heading', { level: 2, name: 'Shared Applicants Summary' })
        .closest('section'),
    ).toHaveClass('lg:col-span-7');
    expect(screen.getByRole('button', { name: 'View List' })).toBeEnabled();

    const submitResultsBtn = screen.getByRole('button', {
      name: 'Submit Results',
    });
    expect(submitResultsBtn).toBeEnabled();
    fireEvent.click(submitResultsBtn);
    expect(onNavigate).toHaveBeenCalledWith('submit-results');
  });

  it('triggers action-first navigation CTAs on Student and Senior Coordinator dashboards', () => {
    const onStudentNavigate = vi.fn();
    const { rerender } = render(
      <StudentDashboard
        data={SYNTHETIC_STUDENT_DASHBOARD}
        onNavigateSection={onStudentNavigate}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Browse Eligible' }));
    expect(onStudentNavigate).toHaveBeenCalledWith('eligible-opportunities');

    fireEvent.click(screen.getAllByRole('button', { name: 'View Details' })[0]);
    expect(onStudentNavigate).toHaveBeenCalledTimes(2);
    expect(onStudentNavigate).toHaveBeenLastCalledWith('eligible-opportunities');

    const onSeniorNavigate = vi.fn();
    rerender(
      <SeniorCoordinatorDashboard
        data={SYNTHETIC_SENIOR_COORDINATOR_DASHBOARD}
        onNavigateSection={onSeniorNavigate}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Review Queue' }));
    expect(onSeniorNavigate).toHaveBeenCalledWith('verification-queue');

    fireEvent.click(screen.getByRole('button', { name: 'Student Corrections' }));
    expect(onSeniorNavigate).toHaveBeenCalledWith('student-corrections');
  });

  it('triggers action-first navigation CTAs on T&P, Faculty, Recruiter, and Super Admin dashboards', () => {
    const onTnpNavigate = vi.fn();
    const { rerender } = render(
      <TnpCoordinatorDashboard
        data={SYNTHETIC_TNP_COORDINATOR_DASHBOARD}
        onNavigateSection={onTnpNavigate}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Companies' }));
    expect(onTnpNavigate).toHaveBeenCalledWith('companies');

    const onFacultyNavigate = vi.fn();
    rerender(
      <FacultyCoordinatorDashboard
        data={SYNTHETIC_FACULTY_COORDINATOR_DASHBOARD}
        onNavigateSection={onFacultyNavigate}
      />,
    );
    fireEvent.click(screen.getAllByRole('button', { name: 'Review' })[0]);
    expect(onFacultyNavigate).toHaveBeenCalledWith('verification-overrides');
    fireEvent.click(
      screen.getAllByRole('button', { name: 'Analytics & Reports' })[0],
    );
    expect(onFacultyNavigate).toHaveBeenCalledWith('analytics-reports');

    const onRecruiterNavigate = vi.fn();
    rerender(
      <RecruiterDashboard
        data={SYNTHETIC_RECRUITER_DASHBOARD}
        onNavigateSection={onRecruiterNavigate}
      />,
    );
    fireEvent.click(
      screen.getAllByRole('button', { name: 'Company Profile' })[0],
    );
    expect(onRecruiterNavigate).toHaveBeenCalledWith('company-profile');

    const onAdminNavigate = vi.fn();
    rerender(
      <SuperAdminDashboard
        data={SYNTHETIC_SUPER_ADMIN_DASHBOARD}
        onNavigateSection={onAdminNavigate}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Audit Logs' }));
    expect(onAdminNavigate).toHaveBeenCalledWith('audit-logs');
    fireEvent.click(screen.getAllByRole('button', { name: 'System Settings' })[0]);
    expect(onAdminNavigate).toHaveBeenCalledWith('system-settings');
  });
});
