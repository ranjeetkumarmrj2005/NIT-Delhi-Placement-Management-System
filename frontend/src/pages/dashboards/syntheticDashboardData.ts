import type {
  FacultyCoordinatorDashboardData,
  RecruiterDashboardData,
  SeniorCoordinatorDashboardData,
  StudentDashboardData,
  SuperAdminDashboardData,
  TnpCoordinatorDashboardData,
} from '../../types/dashboards';

/**
 * Synthetic preview datasets strictly for Stage 1 local development and automated tests.
 * Never bundled in production builds (`vite.config.ts` dev-preview boundary).
 */
export const SYNTHETIC_STUDENT_DASHBOARD: StudentDashboardData = {
  studentName: 'Riya Sharma',
  rollNumber: '2024ECE901',
  branch: 'ECE',
  verificationStatus: 'verified',
  submittedCgpa: '8.42',
  activeBacklog: false,
  eligibleCount: 4,
  applicationsCount: 2,
  offersCount: 0,
  eligibleOpportunities: [
    {
      id: 'drive-apex-sde-intern',
      companyName: 'Apex Systems Pvt. Ltd.',
      roleTitle: 'Software Engineer Intern',
      opportunityType: 'Internship',
      compensationDisplay: 'INR 45,000 / month',
      deadline: '2026-12-18',
      status: 'eligible',
      eligibilitySummary:
        'Meets published academic criteria; institutional application policy rules apply once confirmed.',
    },
    {
      id: 'drive-cloudwave-analyst',
      companyName: 'CloudWave Labs',
      roleTitle: 'Associate Analyst',
      opportunityType: 'Full-Time',
      compensationDisplay: '12.0 LPA (Annual CTC)',
      deadline: '2026-12-21',
      status: 'policy_pending',
      eligibilitySummary:
        'Company academic check satisfied; institutional offer-policy rules remain pending confirmation.',
    },
  ],
  recentNotices: [
    {
      id: 'notice-1',
      title: 'Online assessment shortlist published for DataCore Technologies',
      date: '2026-12-13',
      category: 'Shortlist Update',
    },
    {
      id: 'notice-2',
      title: 'Keep your bonafide academic verification status updated before deadlines',
      date: '2026-12-11',
      category: 'Placement Notice',
    },
  ],
};

export const SYNTHETIC_TNP_COORDINATOR_DASHBOARD: TnpCoordinatorDashboardData = {
  activeDrivesCount: 8,
  totalApplicantsCount: 312,
  pendingRecruiterRequestsCount: 2,
  upcomingDeadlinesCount: 3,
  drives: [
    {
      id: 'tnp-drive-1',
      companyName: 'Apex Systems Pvt. Ltd.',
      roleTitle: 'Software Engineer Intern',
      source: 'T&P Direct',
      applicantCount: 94,
      deadline: '2026-12-18',
      status: 'published',
    },
    {
      id: 'tnp-drive-2',
      companyName: 'CloudWave Labs',
      roleTitle: 'Associate Analyst',
      source: 'Recruiter Request',
      applicantCount: 68,
      deadline: '2026-12-21',
      status: 'pending_approval',
    },
  ],
  companies: [
    {
      id: 'comp-1',
      companyName: 'Apex Systems Pvt. Ltd.',
      source: 'T&P Direct',
      drivesCount: 2,
      status: 'approved',
      hasPrivateContactsOnFile: true,
    },
    {
      id: 'comp-2',
      companyName: 'CloudWave Labs',
      source: 'Recruiter Request',
      drivesCount: 1,
      status: 'pending_review',
      hasPrivateContactsOnFile: true,
    },
  ],
};

export const SYNTHETIC_SENIOR_COORDINATOR_DASHBOARD: SeniorCoordinatorDashboardData = {
  pendingVerificationsCount: 18,
  flaggedDiscrepanciesCount: 3,
  verifiedProfilesCount: 94,
  activeDrivesCount: 8,
  verificationQueue: [
    {
      id: 'ver-1',
      rollNumber: '2024CSE902',
      studentName: 'Aarav Mehta',
      branch: 'CSE',
      submittedCgpa: '7.85',
      submittedBacklog: 'No',
      claimCheck: 'Mismatch Flagged',
      status: 'flagged',
    },
    {
      id: 'ver-2',
      rollNumber: '2024EE904',
      studentName: 'Neha Kulkarni',
      branch: 'EE',
      submittedCgpa: '8.15',
      submittedBacklog: 'No',
      claimCheck: 'Awaiting Review',
      status: 'pending',
    },
  ],
  recentCorrections: [
    {
      id: 'corr-1',
      rollNumber: '2024ME907',
      fieldLabel: 'Current CGPA',
      previousValue: '7.90',
      updatedValue: '7.95',
      updatedAt: '2026-12-12 16:40',
    },
  ],
};

export const SYNTHETIC_FACULTY_COORDINATOR_DASHBOARD: FacultyCoordinatorDashboardData = {
  uniqueStudentsPlaced: 145,
  totalOffers: 178,
  pendingApprovalsCount: 4,
  flaggedOverridesCount: 2,
  fullTimeCtcSummary: {
    highestLpa: '28.0 LPA',
    averageLpa: '13.4 LPA',
    medianLpa: '12.0 LPA',
  },
  internshipStipendSummary: {
    highestMonthly: 'INR 85,000 / month',
    averageMonthly: 'INR 42,000 / month',
    medianMonthly: 'INR 40,000 / month',
  },
  oversightQueue: [
    {
      id: 'ov-1',
      category: 'Verification Override',
      subject: '2024CSE902 — Backlog Discrepancy',
      summary:
        'Flagged active backlog claim requires faculty review or reason-recorded decision.',
      status: 'flagged',
    },
    {
      id: 'ov-2',
      category: 'Company Approval',
      subject: 'CloudWave Labs — Recruiter Request',
      summary:
        'External recruiter onboarding and initial drive proposal awaiting institutional approval.',
      status: 'pending',
    },
  ],
  coordinatorActivity: [
    {
      id: 'act-1',
      coordinatorName: 'Ananya Nair',
      actionSummary: 'Verified academic claims for 12 ECE cohort records',
      timestamp: '2026-12-13 11:20',
    },
    {
      id: 'act-2',
      coordinatorName: 'Arjun Verma',
      actionSummary: 'Uploaded Online Assessment shortlist preview for DataCore Tech',
      timestamp: '2026-12-12 17:05',
    },
  ],
};

export const SYNTHETIC_RECRUITER_DASHBOARD: RecruiterDashboardData = {
  companyName: 'CloudWave Labs',
  approvalStatus: 'pending_review',
  proposedDrivesCount: 1,
  sharedApplicantsCount: 0,
  pendingResultSubmissionsCount: 0,
  proposedDrives: [
    {
      id: 'rec-drive-1',
      roleTitle: 'Associate Analyst',
      opportunityType: 'Full-Time',
      compensationDisplay: '12.0 LPA (Annual CTC)',
      status: 'pending_review',
    },
  ],
  sharedApplicants: [],
};

export const SYNTHETIC_SUPER_ADMIN_DASHBOARD: SuperAdminDashboardData = {
  activeAccountsCount: 438,
  configuredRolesCount: 6,
  recentAuditEventsCount: 29,
  systemStatusLabel: 'Healthy',
  recentAccounts: [
    {
      id: 'acc-1',
      syntheticEmail: 'coord.synth@example.edu',
      roleLabel: 'T&P Coordinator',
      status: 'active',
    },
    {
      id: 'acc-2',
      syntheticEmail: 'senior.synth@example.edu',
      roleLabel: 'Senior T&P Coordinator',
      status: 'active',
    },
  ],
  auditEvents: [
    {
      id: 'aud-1',
      timestamp: '2026-12-13 10:15:00',
      actorLabel: 'fac.synth@example.edu',
      actionCode: 'VERIFICATION_OVERRIDE',
      targetSummary: 'Student record 2024CSE902',
    },
    {
      id: 'aud-2',
      timestamp: '2026-12-12 18:10:00',
      actorLabel: 'admin.synth@example.edu',
      actionCode: 'ACCOUNT_STATUS_UPDATED',
      targetSummary: 'Coordinator account coord.synth@example.edu',
    },
  ],
};
