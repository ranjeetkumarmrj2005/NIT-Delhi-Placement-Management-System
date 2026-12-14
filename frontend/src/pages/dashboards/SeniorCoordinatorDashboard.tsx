import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileEdit,
  FileSpreadsheet,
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
import type { SeniorCoordinatorDashboardData } from '../../types/dashboards';
import type { StatusTone } from '../../types/ui';

export interface SeniorCoordinatorDashboardProps {
  data: SeniorCoordinatorDashboardData;
  onNavigateSection?: (navItemId: string) => void;
}

const VERIFICATION_BADGE: Record<
  SeniorCoordinatorDashboardData['verificationQueue'][number]['status'],
  { label: string; tone: StatusTone }
> = {
  pending: { label: 'Pending Review', tone: 'pending' },
  flagged: { label: 'Discrepancy Flagged', tone: 'flagged' },
  verified: { label: 'Verified', tone: 'verified' },
};

/**
 * Senior T&P Coordinator dashboard (Batch A2.2 queue-first 8/4 layout + opt-in C2 KPI trial).
 * Preserves discrepancy guarding and audited academic correction transparency.
 */
export function SeniorCoordinatorDashboard({
  data,
  onNavigateSection,
}: SeniorCoordinatorDashboardProps) {
  return (
    <div className="space-y-4 sm:space-y-5">
      <PageHeader
        breadcrumbs={['Senior T&P Coordinator', 'Dashboard']}
        title="Verification & Operations Dashboard"
        subtitle="Inspect uploaded bonafide certificates, resolve discrepancies, and oversee placement drives • Synthetic Sample Preview"
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<FileEdit className="h-4 w-4" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('student-corrections')}
            >
              Student Corrections
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<ClipboardCheck className="h-4 w-4" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('verification-queue')}
            >
              Open Verification Queue
            </Button>
          </div>
        }
      />

      <AlertBanner
        tone="warning"
        compact
        title="Discrepancy Guard Rule Active"
        action={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onNavigateSection?.('verification-queue')}
          >
            Review Queue
          </Button>
        }
      >
        CGPA or active-backlog mismatches against bonafide evidence remain
        pending verification until resolved via audited correction.
      </AlertBanner>

      {/* KPI Strip (Controlled C2 Trial: Inter Semibold Tabular Numerals + Icon Chips) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Pending Verifications"
          value={data.pendingVerificationsCount}
          valueTypography="sans"
          icon={<Clock className="h-4 w-4" aria-hidden="true" />}
          iconTone="amber"
          helper="Awaiting bonafide review"
          badge={<StatusBadge tone="pending">Queue</StatusBadge>}
        />
        <KpiCard
          label="Flagged Discrepancies"
          value={data.flaggedDiscrepanciesCount}
          valueTypography="sans"
          icon={<AlertTriangle className="h-4 w-4" aria-hidden="true" />}
          iconTone="amber"
          helper="Pending verification until discrepancy is resolved"
          badge={<StatusBadge tone="flagged">Pending Verification</StatusBadge>}
        />
        <KpiCard
          label="Verified Profiles"
          value={data.verifiedProfilesCount}
          valueTypography="sans"
          icon={<CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
          iconTone="green"
          helper="Ready for eligibility engine"
          badge={<StatusBadge tone="verified">Verified</StatusBadge>}
        />
        <KpiCard
          label="Active Drives"
          value={data.activeDrivesCount}
          valueTypography="sans"
          icon={<Briefcase className="h-4 w-4" aria-hidden="true" />}
          iconTone="blue"
          helper="Operational monitoring"
        />
      </div>

      {/* Main Content Split: 8/4 Asymmetric Grid Aligned to Content Height */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Verification Queue (Wider 8-Column Primary Surface) */}
        <Card className="lg:col-span-8">
          <CardHeader
            title="Academic Verification Queue"
            subtitle="Compare submitted CGPA and active backlog claims with private evidence"
            action={
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigateSection?.('verification-queue')}
              >
                Full Queue
              </Button>
            }
          />
          <CardContent>
            {data.verificationQueue.length === 0 ? (
              <EmptyState
                title="Verification queue is clear"
                description="All submitted student bonafide records have been reviewed."
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] text-[13px] text-[#64748B]">
                      <th scope="col" className="pb-3 pr-4 font-semibold">
                        Student
                      </th>
                      <th scope="col" className="pb-3 pr-4 font-semibold">
                        CGPA / Backlog
                      </th>
                      <th scope="col" className="pb-3 pr-4 font-semibold">
                        Evidence Check
                      </th>
                      <th scope="col" className="pb-3 font-semibold">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {data.verificationQueue.map((item) => {
                      const badge = VERIFICATION_BADGE[item.status];
                      return (
                        <tr key={item.id}>
                          <td className="py-3.5 pr-4">
                            <p className="font-semibold text-[#0F172A]">
                              {item.studentName}
                            </p>
                            <p className="font-mono text-[13px] text-[#64748B]">
                              {item.rollNumber} • {item.branch}
                            </p>
                          </td>
                          <td className="py-3.5 pr-4 font-mono text-sm font-medium text-[#0F172A] tabular-nums">
                            {item.submittedCgpa} / {item.submittedBacklog}
                          </td>
                          <td className="py-3.5 pr-4 text-sm text-[#475569]">
                            {item.claimCheck}
                          </td>
                          <td className="py-3.5">
                            <StatusBadge tone={badge.tone}>
                              {badge.label}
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
              Verifying CGPA and active backlogs only; original entries stay
              preserved.
            </span>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={
                <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              }
              onClick={() => onNavigateSection?.('applicants-results')}
            >
              Applicants &amp; Results
            </Button>
          </CardFooter>
        </Card>

        {/* Audited Correction History (Narrower 4-Column Secondary Feed) */}
        <Card className="lg:col-span-4">
          <CardHeader
            title="Recent Audited Corrections"
            subtitle="Original values preserved alongside authorized updates"
            action={
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<FileEdit className="h-3.5 w-3.5" aria-hidden="true" />}
                onClick={() => onNavigateSection?.('student-corrections')}
              >
                Corrections
              </Button>
            }
          />
          <CardContent>
            {data.recentCorrections.length === 0 ? (
              <EmptyState
                title="No recent corrections recorded"
                description="Authorized academic or profile edits appear here with audit timestamps."
              />
            ) : (
              <ul className="space-y-3">
                {data.recentCorrections.map((entry) => (
                  <li
                    key={entry.id}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono font-semibold text-[#0F172A]">
                        {entry.rollNumber} — {entry.fieldLabel}
                      </span>
                      <span className="font-mono text-[13px] text-[#64748B] tabular-nums">
                        {entry.updatedAt}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] text-[#475569]">
                      Original:{' '}
                      <span className="font-mono text-[#0F172A]">
                        {entry.previousValue}
                      </span>{' '}
                      → Updated:{' '}
                      <span className="font-mono font-semibold text-[#0F172A]">
                        {entry.updatedValue}
                      </span>
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
          <CardFooter className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13px] text-[#64748B]">
              Academic updates trigger re-verification before eligibility checks.
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigateSection?.('recruitment-drives')}
            >
              Drives
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
