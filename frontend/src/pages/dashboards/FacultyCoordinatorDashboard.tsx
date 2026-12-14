import {
  AlertTriangle,
  Award,
  BarChart3,
  CheckSquare,
  History,
  ShieldCheck,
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
import type { FacultyCoordinatorDashboardData } from '../../types/dashboards';

export interface FacultyCoordinatorDashboardProps {
  data: FacultyCoordinatorDashboardData;
  onNavigateSection?: (navItemId: string) => void;
}

/**
 * Faculty Coordinator / T&P Officer oversight dashboard (Batch A2.3 oversight-first + C1/C2).
 * Strictly separates unique placed students vs. total offers and full-time CTC vs. monthly stipends.
 */
export function FacultyCoordinatorDashboard({
  data,
  onNavigateSection,
}: FacultyCoordinatorDashboardProps) {
  return (
    <div className="space-y-4 sm:space-y-5">
      <PageHeader
        breadcrumbs={['Faculty Coordinator / TPO', 'Dashboard']}
        title="Faculty Oversight & Analytics Dashboard"
        subtitle="Review verification escalations, company/drive approvals, audit logs, and separated metrics • Synthetic Sample Preview"
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<BarChart3 className="h-4 w-4" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('analytics-reports')}
            >
              Analytics &amp; Reports
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('verification-overrides')}
            >
              Reviews &amp; Overrides
            </Button>
          </div>
        }
      />

      <AlertBanner
        tone="info"
        compact
        title="Institutional Governance & Reason Logging"
        action={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onNavigateSection?.('company-drive-approvals')}
          >
            Approvals
          </Button>
        }
      >
        Overrides require an explicit recorded reason; mandatory sign-off
        triggers remain configurable pending institutional policy confirmation.
      </AlertBanner>

      {/* KPI Strip — Unique Placed strictly separated from Total Offers (C2: Inter Semibold Tabular Numerals) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Unique Students Placed"
          value={data.uniqueStudentsPlaced}
          valueTypography="sans"
          icon={<UserCheck className="h-4 w-4" aria-hidden="true" />}
          iconTone="green"
          helper="Distinct placed students (final counting rules pending)"
          badge={<StatusBadge tone="verified">Unique Students</StatusBadge>}
        />
        <KpiCard
          label="Total Offers Recorded"
          value={data.totalOffers}
          valueTypography="sans"
          icon={<Award className="h-4 w-4" aria-hidden="true" />}
          iconTone="blue"
          helper="Tracked separately from unique students"
          badge={<StatusBadge tone="applied">Total Offers</StatusBadge>}
        />
        <KpiCard
          label="Pending Approvals"
          value={data.pendingApprovalsCount}
          valueTypography="sans"
          icon={<CheckSquare className="h-4 w-4" aria-hidden="true" />}
          iconTone="amber"
          helper="Companies & drives awaiting review"
          badge={<StatusBadge tone="pending">Oversight</StatusBadge>}
        />
        <KpiCard
          label="Flagged Overrides"
          value={data.flaggedOverridesCount}
          valueTypography="sans"
          icon={<AlertTriangle className="h-4 w-4" aria-hidden="true" />}
          iconTone="amber"
          helper="Verification escalations"
          badge={<StatusBadge tone="flagged">Requires Review</StatusBadge>}
        />
      </div>

      {/* Primary Oversight Split: 7/5 Asymmetric Grid Aligned to Content Height */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Pending Verification Overrides & Approvals */}
        <Card className="lg:col-span-7">
          <CardHeader
            title="Oversight & Approval Queue"
            subtitle="Escalated verifications and company or drive approvals"
            action={
              <Button
                variant="ghost"
                size="sm"
                leftIcon={
                  <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
                }
                onClick={() => onNavigateSection?.('company-drive-approvals')}
              >
                Approvals
              </Button>
            }
          />
          <CardContent className="space-y-3">
            {data.oversightQueue.length === 0 ? (
              <EmptyState
                title="No pending oversight actions"
                description="Verification escalations and drive approvals requiring faculty review will appear here."
              />
            ) : (
              <ul className="space-y-3">
                {data.oversightQueue.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                          {item.category}
                        </p>
                        <p className="mt-0.5 text-[15px] font-semibold text-[#0F172A]">
                          {item.subject}
                        </p>
                      </div>
                      <StatusBadge
                        tone={item.status === 'flagged' ? 'flagged' : 'pending'}
                      >
                        {item.status === 'flagged' ? 'Flagged' : 'Pending'}
                      </StatusBadge>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                      <p className="min-w-0 flex-1 text-[13px] leading-5 text-[#475569]">
                        {item.summary}
                      </p>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          onNavigateSection?.(
                            item.status === 'flagged'
                              ? 'verification-overrides'
                              : 'company-drive-approvals',
                          )
                        }
                      >
                        Review
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
          <CardFooter className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13px] text-[#64748B]">
              Overrides log mandatory reasons in audit history.
            </span>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onNavigateSection?.('verification-overrides')}
            >
              Open Reviews
            </Button>
          </CardFooter>
        </Card>

        {/* Coordinator Activity Summary */}
        <Card className="lg:col-span-5">
          <CardHeader
            title="Coordinator Audit Activity"
            subtitle="Recent verification and operational logs"
            action={
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<History className="h-3.5 w-3.5" aria-hidden="true" />}
                onClick={() => onNavigateSection?.('coordinator-audit')}
              >
                Audit Summary
              </Button>
            }
          />
          <CardContent>
            {data.coordinatorActivity.length === 0 ? (
              <EmptyState
                title="No coordinator activity logged"
                description="Staff verification and recruitment operations appear here."
              />
            ) : (
              <ul className="divide-y divide-[#E2E8F0]">
                {data.coordinatorActivity.map((entry) => (
                  <li key={entry.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-semibold text-[#0F172A]">
                        {entry.coordinatorName}
                      </span>
                      <span className="font-mono text-[13px] text-[#64748B] tabular-nums">
                        {entry.timestamp}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-[#475569]">
                      {entry.actionSummary}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
          <CardFooter className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13px] text-[#64748B]">
              System user provisioning remains restricted to Super Admin.
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigateSection?.('notifications')}
            >
              Notifications
            </Button>
          </CardFooter>
        </Card>
      </div>

      {/* Separated Compensation Summary Card */}
      <Card>
        <CardHeader
          title="Placement Compensation Summary (Separated by Type)"
          subtitle="Annual Full-Time CTC and Monthly Internship Stipends are calculated independently and never combined."
          action={
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('analytics-reports')}
            >
              Analytics &amp; Reports
            </Button>
          }
        />
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            {
              title: 'Full-Time CTC Statistics (Annual LPA)',
              accentClass: 'text-[#1E3A8A]',
              rows: [
                { label: 'Highest', value: data.fullTimeCtcSummary.highestLpa },
                { label: 'Average', value: data.fullTimeCtcSummary.averageLpa },
                { label: 'Median', value: data.fullTimeCtcSummary.medianLpa },
              ],
            },
            {
              title: 'Internship Stipend Statistics (Monthly INR)',
              accentClass: 'text-[#047857]',
              rows: [
                {
                  label: 'Highest',
                  value: data.internshipStipendSummary.highestMonthly,
                },
                {
                  label: 'Average',
                  value: data.internshipStipendSummary.averageMonthly,
                },
                {
                  label: 'Median',
                  value: data.internshipStipendSummary.medianMonthly,
                },
              ],
            },
          ].map((group) => (
            <div
              key={group.title}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5"
            >
              <h3
                className={`text-[13px] font-semibold tracking-wider uppercase ${group.accentClass}`}
              >
                {group.title}
              </h3>
              <dl className="mt-3 divide-y divide-[#E2E8F0] text-sm">
                {group.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-3 py-2 first:pt-0 last:pb-0"
                  >
                    <dt className="text-[13px] font-medium text-[#64748B]">
                      {row.label}
                    </dt>
                    <dd className="font-sans text-[15px] font-semibold whitespace-nowrap text-[#0F172A] tabular-nums sm:text-base">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
