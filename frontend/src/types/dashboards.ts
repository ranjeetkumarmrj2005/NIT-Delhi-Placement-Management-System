export type StudentOpportunityStatus =
  | 'eligible'
  | 'pending_verification'
  | 'policy_pending';

export interface StudentOpportunitySummary {
  id: string;
  companyName: string;
  roleTitle: string;
  opportunityType: 'Internship' | 'Full-Time' | 'Intern + FTE';
  compensationDisplay: string;
  deadline: string;
  status: StudentOpportunityStatus;
  eligibilitySummary: string;
}

export interface PlacementUpdateItem {
  id: string;
  title: string;
  date: string;
  category: string;
}

export interface StudentDashboardData {
  studentName: string;
  rollNumber: string;
  branch: string;
  verificationStatus: 'verified' | 'pending' | 'flagged';
  submittedCgpa: string;
  activeBacklog: boolean;
  eligibleCount: number;
  applicationsCount: number;
  offersCount: number;
  eligibleOpportunities: StudentOpportunitySummary[];
  recentNotices: PlacementUpdateItem[];
}

export interface CoordinatorDriveSummary {
  id: string;
  companyName: string;
  roleTitle: string;
  source: 'T&P Direct' | 'Recruiter Request';
  applicantCount: number;
  deadline: string;
  status: 'published' | 'draft' | 'pending_approval';
}

export interface HybridCompanySummary {
  id: string;
  companyName: string;
  source: 'T&P Direct' | 'Recruiter Request';
  drivesCount: number;
  status: 'approved' | 'pending_review';
  hasPrivateContactsOnFile: boolean;
}

export interface TnpCoordinatorDashboardData {
  activeDrivesCount: number;
  totalApplicantsCount: number;
  pendingRecruiterRequestsCount: number;
  upcomingDeadlinesCount: number;
  drives: CoordinatorDriveSummary[];
  companies: HybridCompanySummary[];
}

export interface VerificationQueueItem {
  id: string;
  rollNumber: string;
  studentName: string;
  branch: string;
  submittedCgpa: string;
  submittedBacklog: 'Yes' | 'No';
  claimCheck: 'Matches Certificate' | 'Mismatch Flagged' | 'Awaiting Review';
  status: 'pending' | 'flagged' | 'verified';
}

export interface RecentCorrectionSummary {
  id: string;
  rollNumber: string;
  fieldLabel: string;
  previousValue: string;
  updatedValue: string;
  updatedAt: string;
}

export interface SeniorCoordinatorDashboardData {
  pendingVerificationsCount: number;
  flaggedDiscrepanciesCount: number;
  verifiedProfilesCount: number;
  activeDrivesCount: number;
  verificationQueue: VerificationQueueItem[];
  recentCorrections: RecentCorrectionSummary[];
}

export interface FacultyOversightItem {
  id: string;
  category: 'Verification Override' | 'Company Approval' | 'Drive Approval';
  subject: string;
  summary: string;
  status: 'flagged' | 'pending';
}

export interface CoordinatorAuditEntry {
  id: string;
  coordinatorName: string;
  actionSummary: string;
  timestamp: string;
}

export interface FacultyCoordinatorDashboardData {
  /** Distinct count of placed students (strictly separated from totalOffers). */
  uniqueStudentsPlaced: number;
  /** Total accepted/issued offers across students. */
  totalOffers: number;
  pendingApprovalsCount: number;
  flaggedOverridesCount: number;
  fullTimeCtcSummary: {
    highestLpa: string;
    averageLpa: string;
    medianLpa: string;
  };
  internshipStipendSummary: {
    highestMonthly: string;
    averageMonthly: string;
    medianMonthly: string;
  };
  oversightQueue: FacultyOversightItem[];
  coordinatorActivity: CoordinatorAuditEntry[];
}

export interface RecruiterProposedDriveItem {
  id: string;
  roleTitle: string;
  opportunityType: 'Internship' | 'Full-Time' | 'Intern + FTE';
  compensationDisplay: string;
  status: 'approved' | 'pending_review';
}

export interface RecruiterSharedApplicantItem {
  id: string;
  rollNumber: string;
  studentName: string;
  branch: string;
  verifiedCgpa: string;
  resumeAvailable: boolean;
}

export interface RecruiterDashboardData {
  companyName: string;
  approvalStatus: 'approved' | 'pending_review';
  proposedDrivesCount: number;
  sharedApplicantsCount: number;
  pendingResultSubmissionsCount: number;
  proposedDrives: RecruiterProposedDriveItem[];
  sharedApplicants: RecruiterSharedApplicantItem[];
}

export interface AdminAccountSummary {
  id: string;
  syntheticEmail: string;
  roleLabel: string;
  status: 'active' | 'inactive';
}

export interface SystemAuditEventItem {
  id: string;
  timestamp: string;
  actorLabel: string;
  actionCode: string;
  targetSummary: string;
}

export interface SuperAdminDashboardData {
  activeAccountsCount: number;
  configuredRolesCount: number;
  recentAuditEventsCount: number;
  systemStatusLabel: string;
  recentAccounts: AdminAccountSummary[];
  auditEvents: SystemAuditEventItem[];
}
