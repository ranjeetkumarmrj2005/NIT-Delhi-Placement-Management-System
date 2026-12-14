import {
  Briefcase,
  Building2,
  CalendarClock,
  FileSpreadsheet,
  Megaphone,
  Users,
} from 'lucide-react';
import {
  AlertBanner,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  EmptyState,
  KpiCard,
  PageHeader,
  StatusBadge,
} from '../../components';
import type { TnpCoordinatorDashboardData } from '../../types/dashboards';
import type { StatusTone } from '../../types/ui';
import { formatDeadlineStatus } from './dateFormatting';

export interface TnpCoordinatorDashboardProps {
  data: TnpCoordinatorDashboardData;
  onNavigateSection?: (navItemId: string) => void;
}

/** Deterministic synthetic preview reference date matching Stage 1 sample fixtures (never Date.now()). */
const PREVIEW_REFERENCE_DATE = '2026-12-14';

const DRIVE_STATUS_META: Record<
  TnpCoordinatorDashboardData['drives'][number]['status'],
  { label: string; tone: StatusTone }
> = {
  published: { label: 'Published', tone: 'verified' },
  draft: { label: 'Draft', tone: 'neutral' },
  pending_approval: { label: 'Approval Pending', tone: 'pending' },
};

/**
 * T&P Coordinator operational dashboard (Batch A2.3 queue-first 8/4 layout + C1/C2).
 * Supports full recruitment workflow with or without recruiter portal login;
 * excludes certificate verification and post-submission academic edits.
 */
export function TnpCoordinatorDashboard({
  data,
  onNavigateSection,
}: TnpCoordinatorDashboardProps) {
  return (
    <div className="space-y-4 sm:space-y-5">
      <PageHeader
        breadcrumbs={['T&P Coordinator', 'Dashboard']}
        title="Placement Operations Dashboard"
        subtitle="Manage companies, recruitment drives, applicant sheets, and student announcements • Synthetic Sample Preview"
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={
                <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              }
              onClick={() => onNavigateSection?.('applicants-excel')}
            >
              Applicants &amp; Excel
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Briefcase className="h-4 w-4" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('recruitment-drives')}
            >
              Manage Drives
            </Button>
          </div>
        }
      />

      <AlertBanner
        tone="info"
        compact
        title="Recruiter-Independent Workflow Ready"
        action={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onNavigateSection?.('companies')}
          >
            Companies
          </Button>
        }
      >
        Create company records, publish drives, export applicant lists, and
        import result sheets directly even when recruiters coordinate offline.
      </AlertBanner>

      {/* KPI Strip (C2: Inter Semibold Tabular Numerals + Icon Chips) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Active Drives"
          value={data.activeDrivesCount}
          valueTypography="sans"
          icon={<Briefcase className="h-4 w-4" aria-hidden="true" />}
          iconTone="blue"
          helper="Open or in progress"
        />
        <KpiCard
          label="Total Applications"
          value={data.totalApplicantsCount}
          valueTypography="sans"
          icon={<Users className="h-4 w-4" aria-hidden="true" />}
          iconTone="slate"
          helper="Across active drives"
        />
        <KpiCard
          label="Recruiter Requests"
          value={data.pendingRecruiterRequestsCount}
          valueTypography="sans"
          icon={<Building2 className="h-4 w-4" aria-hidden="true" />}
          iconTone="amber"
          helper="Optional portal inquiries"
          badge={<StatusBadge tone="pending">Review Queue</StatusBadge>}
        />
        <KpiCard
          label="Upcoming Deadlines"
          value={data.upcomingDeadlinesCount}
          valueTypography="sans"
          icon={<CalendarClock className="h-4 w-4" aria-hidden="true" />}
          iconTone="amber"
          helper="Closing within 7 days"
        />
      </div>

      {/* Main Content Split: 8/4 Asymmetric Grid Aligned to Content Height */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Active Recruitment Drives (Wider 8-Column Table Surface) */}
        <Card className="lg:col-span-8">
          <CardHeader
            title="Active Recruitment Drives"
            subtitle="Hybrid drives created by T&P or submitted by approved recruiters"
            action={
              <Button
                variant="ghost"
                size="sm"
                leftIcon={
                  <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                }
                onClick={() => onNavigateSection?.('applicants-excel')}
              >
                Applicants &amp; Excel
              </Button>
            }
          />
          <CardContent>
            {data.drives.length === 0 ? (
              <EmptyState
                title="No active recruitment drives"
                description="Create a drive directly or review an incoming recruiter proposal to begin."
                action={
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onNavigateSection?.('recruitment-drives')}
                  >
                    Open Recruitment Drives
                  </Button>
                }
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] text-[13px] text-[#64748B]">
                      <th scope="col" className="pb-3 pr-4 font-semibold">
                        Company &amp; Role
                      </th>
                      <th scope="col" className="pb-3 pr-4 font-semibold">
                        Source
                      </th>
                      <th scope="col" className="pb-3 pr-4 font-semibold">
                        Applicants
                      </th>
                      <th scope="col" className="pb-3 font-semibold">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {data.drives.map((drive) => {
                      const statusMeta = DRIVE_STATUS_META[drive.status];
                      const deadlineInfo = formatDeadlineStatus(
                        drive.deadline,
                        PREVIEW_REFERENCE_DATE,
                      );
                      const deadlineDisplay = deadlineInfo.label.includes(
                        deadlineInfo.formattedDate,
                      )
                        ? deadlineInfo.label
                        : `${deadlineInfo.label} • ${deadlineInfo.formattedDate}`;

                      return (
                        <tr key={drive.id}>
                          <td className="py-3.5 pr-4">
                            <p className="font-semibold text-[#0F172A]">
                              {drive.companyName}
                            </p>
                            <p className="text-[13px] text-[#475569]">
                              {drive.roleTitle} •{' '}
                              <span
                                className={
                                  deadlineInfo.isUrgent
                                    ? 'font-medium text-[#B45309]'
                                    : 'text-[#64748B]'
                                }
                              >
                                {deadlineDisplay}
                              </span>
                            </p>
                          </td>
                          <td className="py-3.5 pr-4 text-sm text-[#475569]">
                            {drive.source}
                          </td>
                          <td className="py-3.5 pr-4 font-mono text-sm font-medium text-[#0F172A] tabular-nums">
                            {drive.applicantCount}
                          </td>
                          <td className="py-3.5">
                            <StatusBadge tone={statusMeta.tone}>
                              {statusMeta.label}
                            </StatusBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13px] text-[#64748B]">
              Student exports exclude private HR contacts and bonafide PDFs.
            </span>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Megaphone className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('announcements')}
            >
              Announcements
            </Button>
          </CardFooter>
        </Card>

        {/* Hybrid Company Records (Narrower 4-Column Partner List) */}
        <Card className="lg:col-span-4">
          <CardHeader
            title="Hybrid Company Records"
            subtitle="Direct T&P and optional recruiter records"
            action={
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<Building2 className="h-3.5 w-3.5" aria-hidden="true" />}
                onClick={() => onNavigateSection?.('companies')}
              >
                All Companies
              </Button>
            }
          />
          <CardContent className="space-y-3">
            {data.companies.length === 0 ? (
              <EmptyState
                title="No company records yet"
                description="Add a company record directly from T&P operations to host drives."
              />
            ) : (
              <ul className="space-y-3">
                {data.companies.map((company) => (
                  <li
                    key={company.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                  >
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-[#0F172A]">
                        {company.companyName}
                      </p>
                      <p className="mt-0.5 text-[13px] text-[#475569]">
                        {company.source} • {company.drivesCount}{' '}
                        {company.drivesCount === 1 ? 'drive' : 'drives'} •{' '}
                        {company.hasPrivateContactsOnFile
                          ? 'Staff HR contact on file'
                          : 'No HR contact recorded'}
                      </p>
                    </div>
                    <StatusBadge
                      tone={
                        company.status === 'approved' ? 'verified' : 'pending'
                      }
                    >
                      {company.status === 'approved'
                        ? 'Approved'
                        : 'Pending Review'}
                    </StatusBadge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
          <CardFooter className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13px] text-[#64748B]">
              Certificate verification and academic edits require Senior/Faculty
              authorization.
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigateSection?.('operational-reports')}
            >
              Reports
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
