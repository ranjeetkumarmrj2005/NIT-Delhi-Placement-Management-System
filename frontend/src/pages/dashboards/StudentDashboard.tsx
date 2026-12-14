import {
  ArrowRight,
  Award,
  Bell,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  FileText,
  Lock,
  UserCheck,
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
import type { StudentDashboardData } from '../../types/dashboards';
import type { StatusTone } from '../../types/ui';
import {
  formatCalendarDate,
  formatDeadlineStatus,
  formatRelativeNoticeDate,
} from './dateFormatting';

export interface StudentDashboardProps {
  data: StudentDashboardData;
  onNavigateSection?: (navItemId: string) => void;
}

/** Deterministic synthetic preview reference date matching Stage 1 sample fixtures (never Date.now()). */
const PREVIEW_REFERENCE_DATE = '2026-12-14';

const VERIFICATION_STATUS_META: Record<
  StudentDashboardData['verificationStatus'],
  { label: string; tone: StatusTone }
> = {
  verified: { label: 'Verified', tone: 'verified' },
  pending: { label: 'Pending Verification', tone: 'pending' },
  flagged: { label: 'Needs Review', tone: 'flagged' },
};

const OPPORTUNITY_STATUS_META: Record<
  StudentDashboardData['eligibleOpportunities'][number]['status'],
  { label: string; tone: StatusTone }
> = {
  eligible: { label: 'Eligible', tone: 'verified' },
  pending_verification: { label: 'Pending Verification', tone: 'pending' },
  policy_pending: { label: 'Policy Pending', tone: 'pending' },
};

/**
 * Student role overview dashboard (Batch A2.2 action-first layout + opt-in C2 KPI trial).
 * Never displays other students' private records or recruiter HR contacts.
 */
export function StudentDashboard({
  data,
  onNavigateSection,
}: StudentDashboardProps) {
  const verificationMeta = VERIFICATION_STATUS_META[data.verificationStatus];

  return (
    <div className="space-y-4 sm:space-y-5">
      <PageHeader
        breadcrumbs={['Student', 'Dashboard']}
        title={`Welcome, ${data.studentName}`}
        subtitle={`Roll No. ${data.rollNumber} • ${data.branch} • Synthetic Sample Preview`}
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<UserCheck className="h-4 w-4" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('profile')}
            >
              View Locked Profile
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Briefcase className="h-4 w-4" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('eligible-opportunities')}
            >
              Browse Eligible
            </Button>
          </div>
        }
      />

      {data.verificationStatus !== 'verified' ? (
        <AlertBanner
          tone="warning"
          compact
          title="Academic Verification In Progress"
        >
          Your uploaded bonafide certificate is awaiting review; drives show
          pending verification until completed.
        </AlertBanner>
      ) : (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-[13px] text-[#475569] shadow-xs"
        >
          <div className="flex items-center gap-2.5">
            <Lock
              className="h-4 w-4 shrink-0 text-[#047857]"
              aria-hidden="true"
            />
            <p className="leading-5">
              <span className="font-medium text-[#0F172A]">
                Submitted profile verified &amp; read-only:
              </span>{' '}
              Corrections require authorized Training &amp; Placement office
              review.
            </p>
          </div>
          <StatusBadge tone="verified">Locked &amp; Verified</StatusBadge>
        </div>
      )}

      {/* KPI Strip (Controlled C2 Trial: Inter Semibold Tabular Numerals + Icon Chips) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Academic Verification"
          value={data.submittedCgpa}
          valueTypography="sans"
          icon={<CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
          iconTone={data.verificationStatus === 'verified' ? 'green' : 'amber'}
          helper={`CGPA • Active backlogs: ${data.activeBacklog ? 'Yes' : 'No'}`}
          badge={
            <StatusBadge tone={verificationMeta.tone}>
              {verificationMeta.label}
            </StatusBadge>
          }
        />
        <KpiCard
          label="Eligible Drives"
          value={data.eligibleCount}
          valueTypography="sans"
          icon={<Briefcase className="h-4 w-4" aria-hidden="true" />}
          iconTone="blue"
          helper="Matching verified criteria"
        />
        <KpiCard
          label="My Applications"
          value={data.applicationsCount}
          valueTypography="sans"
          icon={<FileText className="h-4 w-4" aria-hidden="true" />}
          iconTone="slate"
          helper="Submitted this season"
        />
        <KpiCard
          label="Final Offers"
          value={data.offersCount}
          valueTypography="sans"
          icon={<Award className="h-4 w-4" aria-hidden="true" />}
          iconTone="green"
          helper="Confirmed selections"
        />
      </div>

      {/* Main Content Split: 8/4 Asymmetric Grid Aligned to Content Height */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <Card className="lg:col-span-8">
          <CardHeader
            title="Eligible Opportunities"
            subtitle="Open drives matched against your verified academic details"
            action={
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<Briefcase className="h-3.5 w-3.5" aria-hidden="true" />}
                onClick={() => onNavigateSection?.('eligible-opportunities')}
              >
                See All
              </Button>
            }
          />
          <CardContent className="space-y-3">
            {data.eligibleOpportunities.length === 0 ? (
              <EmptyState
                title="No eligible opportunities yet"
                description="Published drives matching your verified academic profile will appear here."
                action={
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onNavigateSection?.('all-drives')}
                  >
                    Browse All Drives
                  </Button>
                }
              />
            ) : (
              <ul className="space-y-3">
                {data.eligibleOpportunities.map((drive) => {
                  const statusMeta = OPPORTUNITY_STATUS_META[drive.status];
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
                    <li
                      key={drive.id}
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-[15px] font-semibold text-[#0F172A]">
                            {drive.companyName}
                          </p>
                          <p className="mt-0.5 text-sm text-[#475569]">
                            {drive.roleTitle} • {drive.opportunityType}
                          </p>
                        </div>
                        <StatusBadge tone={statusMeta.tone}>
                          {statusMeta.label}
                        </StatusBadge>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#475569]">
                          <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                            {drive.compensationDisplay}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 text-[13px] ${
                              deadlineInfo.isOverdue
                                ? 'font-medium text-[#B91C1C]'
                                : deadlineInfo.isUrgent
                                  ? 'font-medium text-[#B45309]'
                                  : 'text-[#475569]'
                            }`}
                          >
                            <CalendarClock
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{deadlineDisplay}</span>
                          </span>
                        </div>

                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() =>
                            onNavigateSection?.('eligible-opportunities')
                          }
                        >
                          View Details
                        </Button>
                      </div>

                      <p className="mt-2.5 text-[13px] leading-5 text-[#64748B]">
                        {drive.eligibilitySummary}
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
          <CardFooter className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13px] text-[#64748B]">
              Company announcements exclude private HR contact details.
            </span>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('my-applications')}
            >
              Track Applications
            </Button>
          </CardFooter>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader
            title="Recent Placement Updates"
            subtitle="Shortlists and cell notices"
            action={
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<Bell className="h-3.5 w-3.5" aria-hidden="true" />}
                onClick={() => onNavigateSection?.('notifications')}
              >
                All Notices
              </Button>
            }
          />
          <CardContent>
            {data.recentNotices.length === 0 ? (
              <EmptyState
                title="No recent notices"
                description="Official placement cell updates and round schedules will appear here."
              />
            ) : (
              <ul className="divide-y divide-[#E2E8F0]">
                {data.recentNotices.map((notice) => (
                  <li key={notice.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                        {notice.category}
                      </span>
                      <span
                        title={formatCalendarDate(notice.date)}
                        className="text-[13px] font-medium text-[#64748B] tabular-nums"
                      >
                        {formatRelativeNoticeDate(
                          notice.date,
                          PREVIEW_REFERENCE_DATE,
                        )}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-6 text-[#0F172A]">
                      {notice.title}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
          <CardFooter className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13px] text-[#64748B]">
              Eligibility also honors confirmed institute placement policies.
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigateSection?.('all-drives')}
            >
              All Drives
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
