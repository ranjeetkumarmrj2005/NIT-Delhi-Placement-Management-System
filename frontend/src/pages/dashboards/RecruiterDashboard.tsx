import { Building2, Lock, PlusCircle, Upload, Users } from 'lucide-react';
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
import type { RecruiterDashboardData } from '../../types/dashboards';

export interface RecruiterDashboardProps {
  data: RecruiterDashboardData;
  onNavigateSection?: (navItemId: string) => void;
}

/**
 * Optional Recruiter / HR dashboard preview (Batch A2.3 + C1/C2).
 * Scoped strictly to own company proposals and explicitly shared applicant fields;
 * pending company access blocks applicant summaries and result submissions.
 */
export function RecruiterDashboard({
  data,
  onNavigateSection,
}: RecruiterDashboardProps) {
  const isCompanyApproved = data.approvalStatus === 'approved';
  const visibleApplicants = isCompanyApproved ? data.sharedApplicants : [];
  const visibleApplicantsCount = isCompanyApproved
    ? data.sharedApplicantsCount
    : 0;
  const visibleSubmissionsCount = isCompanyApproved
    ? data.pendingResultSubmissionsCount
    : 0;

  return (
    <div className="space-y-4 sm:space-y-5">
      <PageHeader
        breadcrumbs={['Recruiter / HR', 'Dashboard']}
        title={data.companyName}
        subtitle="Optional external recruiter portal view • Synthetic Sample Preview"
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Building2 className="h-4 w-4" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('company-profile')}
            >
              Company Profile
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<PlusCircle className="h-4 w-4" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('propose-drive')}
            >
              Propose Drive
            </Button>
          </div>
        }
      />

      <AlertBanner
        tone="warning"
        compact
        title="Optional Portal Preview — Institutional Approval Required"
      >
        External recruiter rollout and company verification rules remain pending
        confirmation; T&amp;P Cell operates drives even without recruiter login.
      </AlertBanner>

      {/* KPI Strip (C2: Inter Semibold Tabular Numerals + Icon Chips) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Company Status"
          value={isCompanyApproved ? 'Approved' : 'In Review'}
          valueTypography="sans"
          icon={<Building2 className="h-4 w-4" aria-hidden="true" />}
          iconTone={isCompanyApproved ? 'green' : 'amber'}
          helper="Institutional verification"
          badge={
            <StatusBadge tone={isCompanyApproved ? 'verified' : 'pending'}>
              {isCompanyApproved ? 'Active' : 'Pending Approval'}
            </StatusBadge>
          }
        />
        <KpiCard
          label="Proposed Drives"
          value={data.proposedDrivesCount}
          valueTypography="sans"
          icon={<PlusCircle className="h-4 w-4" aria-hidden="true" />}
          iconTone="blue"
          helper="Submitted for T&P review"
        />
        <KpiCard
          label="Shared Applicants"
          value={visibleApplicantsCount}
          valueTypography="sans"
          icon={
            isCompanyApproved ? (
              <Users className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Lock className="h-4 w-4" aria-hidden="true" />
            )
          }
          iconTone={isCompanyApproved ? 'blue' : 'slate'}
          helper={
            isCompanyApproved
              ? 'Approved fields only'
              : 'Available after company approval'
          }
        />
        <KpiCard
          label="Result Submissions"
          value={visibleSubmissionsCount}
          valueTypography="sans"
          icon={<Upload className="h-4 w-4" aria-hidden="true" />}
          iconTone={isCompanyApproved ? 'green' : 'slate'}
          helper={
            isCompanyApproved
              ? 'Awaiting placement processing'
              : 'Enabled after company approval'
          }
        />
      </div>

      {/* Role-Specific Split: 7/5 Grid Aligned to Content Height */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Shared Applicants (Primary 7-col table when approved; 5-col locked panel when pending) */}
        <Card
          className={
            isCompanyApproved
              ? 'lg:col-span-7'
              : 'lg:order-2 lg:col-span-5'
          }
        >
          <CardHeader
            title="Shared Applicants Summary"
            subtitle={
              isCompanyApproved
                ? 'Only T&P-approved applicant fields are displayed; certificates and private addresses stay hidden'
                : 'Applicant details stay hidden until institutional review approves your company registration'
            }
            action={
              isCompanyApproved ? (
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<Users className="h-3.5 w-3.5" aria-hidden="true" />}
                  onClick={() => onNavigateSection?.('shared-applicants')}
                >
                  View List
                </Button>
              ) : (
                <StatusBadge tone="pending">Access Locked</StatusBadge>
              )
            }
          />
          <CardContent>
            {!isCompanyApproved ? (
              <EmptyState
                title="Shared applicants locked until approval"
                description="Student applicant summaries can only be viewed after institutional review approves your company and the T&P office shares eligible lists."
              />
            ) : visibleApplicants.length === 0 ? (
              <EmptyState
                title="No applicants shared yet"
                description="Once T&P shares eligible applicant lists for your approved drive, they will appear here."
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[440px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] text-[13px] text-[#64748B]">
                      <th scope="col" className="pb-3 pr-4 font-semibold">
                        Roll No
                      </th>
                      <th scope="col" className="pb-3 pr-4 font-semibold">
                        Student
                      </th>
                      <th scope="col" className="pb-3 pr-4 font-semibold">
                        Verified CGPA
                      </th>
                      <th scope="col" className="pb-3 font-semibold">
                        Resume
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {visibleApplicants.map((applicant) => (
                      <tr key={applicant.id}>
                        <td className="py-3.5 pr-4 font-mono text-sm text-[#0F172A]">
                          {applicant.rollNumber}
                        </td>
                        <td className="py-3.5 pr-4">
                          <p className="font-semibold text-[#0F172A]">
                            {applicant.studentName}
                          </p>
                          <p className="text-[13px] text-[#64748B]">
                            {applicant.branch}
                          </p>
                        </td>
                        <td className="py-3.5 pr-4 font-mono text-sm font-medium text-[#0F172A] tabular-nums">
                          {applicant.verifiedCgpa}
                        </td>
                        <td className="py-3.5">
                          <StatusBadge
                            tone={
                              applicant.resumeAvailable ? 'applied' : 'neutral'
                            }
                          >
                            {applicant.resumeAvailable
                              ? 'Shared'
                              : 'Unavailable'}
                          </StatusBadge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <span className="text-[13px] text-[#64748B]">
              Private student bonafide certificates, permanent addresses, and
              other companies&apos; drives are strictly excluded.
            </span>
          </CardFooter>
        </Card>

        {/* Proposed Drives (Primary 7-col focus while pending; 5-col companion once approved) */}
        <Card
          className={
            isCompanyApproved
              ? 'lg:col-span-5'
              : 'lg:order-1 lg:col-span-7'
          }
        >
          <CardHeader
            title="Proposed Recruitment Drives"
            subtitle="Job proposals submitted for T&P review and publishing"
            action={
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigateSection?.('company-profile')}
              >
                Company Profile
              </Button>
            }
          />
          <CardContent>
            {data.proposedDrives.length === 0 ? (
              <EmptyState
                title="No proposed drives yet"
                description="Submit a job role, compensation unit, and draft criteria for T&P review."
                action={
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onNavigateSection?.('propose-drive')}
                  >
                    Propose New Drive
                  </Button>
                }
              />
            ) : (
              <ul className="space-y-3">
                {data.proposedDrives.map((drive) => (
                  <li
                    key={drive.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                  >
                    <div>
                      <p className="text-[15px] font-semibold text-[#0F172A]">
                        {drive.roleTitle}
                      </p>
                      <p className="mt-0.5 text-sm text-[#475569]">
                        {drive.opportunityType} •{' '}
                        <span className="font-mono font-medium text-[#0F172A]">
                          {drive.compensationDisplay}
                        </span>
                      </p>
                    </div>
                    <StatusBadge
                      tone={
                        drive.status === 'approved' ? 'verified' : 'pending'
                      }
                    >
                      {drive.status === 'approved'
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
              Final drive publishing remains controlled by the T&amp;P Cell.
            </span>
            <Button
              variant="secondary"
              size="sm"
              disabled={!isCompanyApproved}
              aria-disabled={!isCompanyApproved || undefined}
              title={
                isCompanyApproved
                  ? undefined
                  : 'Available after company approval'
              }
              leftIcon={<Upload className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={() => {
                if (isCompanyApproved) {
                  onNavigateSection?.('submit-results');
                }
              }}
            >
              Submit Results
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
