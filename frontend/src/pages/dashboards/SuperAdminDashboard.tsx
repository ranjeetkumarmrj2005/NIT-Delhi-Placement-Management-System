import {
  KeyRound,
  ScrollText,
  Settings,
  ShieldCheck,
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
import type { SuperAdminDashboardData } from '../../types/dashboards';

export interface SuperAdminDashboardProps {
  data: SuperAdminDashboardData;
  onNavigateSection?: (navItemId: string) => void;
}

/**
 * Super Admin system-governance dashboard (Batch A2.3 + C1/C2).
 * Strictly scopes to account, role, configuration, and audit monitoring;
 * excludes routine academic verification, certificate inspection, and drive operations.
 */
export function SuperAdminDashboard({
  data,
  onNavigateSection,
}: SuperAdminDashboardProps) {
  return (
    <div className="space-y-4 sm:space-y-5">
      <PageHeader
        breadcrumbs={['Super Admin', 'Dashboard']}
        title="System Administration Dashboard"
        subtitle="Manage platform accounts, role assignments, configuration settings, and immutable audit logs • Synthetic Sample Preview"
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Settings className="h-4 w-4" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('system-settings')}
            >
              System Settings
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Users className="h-4 w-4" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('user-accounts')}
            >
              Manage Accounts
            </Button>
          </div>
        }
      />

      <AlertBanner
        tone="info"
        compact
        title="Governance Separation Boundary"
        action={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onNavigateSection?.('audit-logs')}
          >
            Audit Logs
          </Button>
        }
      >
        Accounts, roles, configuration, and audit monitoring only; academic
        verification, certificates, and drives stay with authorized placement
        roles.
      </AlertBanner>

      {/* KPI Strip (C2: Inter Semibold Tabular Numerals + Icon Chips) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Active Accounts"
          value={data.activeAccountsCount}
          valueTypography="sans"
          icon={<Users className="h-4 w-4" aria-hidden="true" />}
          iconTone="blue"
          helper="Provisioned synthetic users"
        />
        <KpiCard
          label="Role Definitions"
          value={data.configuredRolesCount}
          valueTypography="sans"
          icon={<KeyRound className="h-4 w-4" aria-hidden="true" />}
          iconTone="slate"
          helper="Institutional role categories"
          badge={<StatusBadge tone="applied">RBAC Ready</StatusBadge>}
        />
        <KpiCard
          label="Recent Audit Events"
          value={data.recentAuditEventsCount}
          valueTypography="sans"
          icon={<ScrollText className="h-4 w-4" aria-hidden="true" />}
          iconTone="amber"
          helper="Recorded security & edit events"
        />
        <KpiCard
          label="Platform Status"
          value={data.systemStatusLabel}
          valueTypography="sans"
          icon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />}
          iconTone="green"
          helper="Configuration baseline"
          badge={<StatusBadge tone="verified">Operational</StatusBadge>}
        />
      </div>

      {/* Asymmetric 7/5 Governance Split Aligned to Content Height */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Account Overview (Wider 7-Column Table Surface) */}
        <Card className="lg:col-span-7">
          <CardHeader
            title="Recent Platform Accounts"
            subtitle="Administrative account status and assigned role"
            action={
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<KeyRound className="h-3.5 w-3.5" aria-hidden="true" />}
                onClick={() => onNavigateSection?.('roles-permissions')}
              >
                Roles &amp; Permissions
              </Button>
            }
          />
          <CardContent>
            {data.recentAccounts.length === 0 ? (
              <EmptyState
                title="No user accounts listed"
                description="Provisioned synthetic staff and student accounts will appear here."
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] text-[13px] text-[#64748B]">
                      <th scope="col" className="pb-3 pr-4 font-semibold">
                        Account Email
                      </th>
                      <th scope="col" className="pb-3 pr-4 font-semibold">
                        Role
                      </th>
                      <th scope="col" className="pb-3 font-semibold">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {data.recentAccounts.map((acc) => (
                      <tr key={acc.id}>
                        <td className="py-3.5 pr-4 font-mono text-[13px] text-[#0F172A]">
                          {acc.syntheticEmail}
                        </td>
                        <td className="py-3.5 pr-4 text-sm text-[#475569]">
                          {acc.roleLabel}
                        </td>
                        <td className="py-3.5">
                          <StatusBadge
                            tone={
                              acc.status === 'active' ? 'verified' : 'neutral'
                            }
                          >
                            {acc.status === 'active' ? 'Active' : 'Inactive'}
                          </StatusBadge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13px] text-[#64748B]">
              Final role-grant governance rules await institutional
              confirmation.
            </span>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Settings className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={() => onNavigateSection?.('system-settings')}
            >
              System Settings
            </Button>
          </CardFooter>
        </Card>

        {/* Immutable Audit Trail Preview (5-Column Feed) */}
        <Card className="lg:col-span-5">
          <CardHeader
            title="System Audit Trail (Append-Only)"
            subtitle="Metadata log without credentials or certificates"
            action={
              <Button
                variant="ghost"
                size="sm"
                leftIcon={
                  <ScrollText className="h-3.5 w-3.5" aria-hidden="true" />
                }
                onClick={() => onNavigateSection?.('audit-logs')}
              >
                All Audit Logs
              </Button>
            }
          />
          <CardContent>
            {data.auditEvents.length === 0 ? (
              <EmptyState
                title="No audit events recorded"
                description="Administrative actions and permission updates will appear here."
              />
            ) : (
              <ul className="divide-y divide-[#E2E8F0]">
                {data.auditEvents.map((event) => (
                  <li key={event.id} className="py-3.5 first:pt-0 last:pb-0 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[13px] font-semibold text-[#1E3A8A]">
                        {event.actionCode}
                      </span>
                      <span className="font-mono text-[13px] text-[#64748B] tabular-nums">
                        {event.timestamp}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#0F172A]">
                      {event.targetSummary}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#64748B]">
                      Actor: <span className="font-mono">{event.actorLabel}</span>
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
          <CardFooter>
            <span className="text-[13px] text-[#64748B]">
              Viewing audit events never exposes student bonafide documents.
            </span>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
