import { useState } from 'react';
import {
  AlertBanner,
  Card,
  CardContent,
  CardHeader,
  PageHeader,
  StatusBadge,
} from './components';
import {
  AppLayout,
  RolePreviewSwitcher,
  SidebarNav,
  getRoleNavigation,
  resolveActiveNavItem,
} from './layouts';
import { DesignSystemShowcase } from './pages/DesignSystemShowcase';
import type { UserRole } from './types/navigation';

function isDevShowcaseRequested(): boolean {
  if (!import.meta.env.DEV || typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('dev') === 'design-system';
}

/**
 * Neutral signed-out workspace rendered in production builds (before Stage 3 auth)
 * and as a fail-closed fallback when no valid role is loaded.
 */
export function SignedOutWorkspace() {
  return (
    <AppLayout
      portalName="Placement Management Portal"
      seasonLabel="Placement Season 2026–27"
      roleLabel="Workspace Pending"
      userName="Guest User"
      sidebar={({ closeDrawer }) => (
        <SidebarNav
          items={[]}
          activeItemId={null}
          onSelectItem={() => closeDrawer()}
          emptyMessage="Sign in with an authorized account to load your workspace navigation."
        />
      )}
    >
      <div className="space-y-6">
        <PageHeader
          breadcrumbs={['Portal', 'Access Pending']}
          title="Workspace Access Pending"
          subtitle="Sign in with an authorized account to view your placement workspace and role navigation."
          action={<StatusBadge tone="pending">Sign-In Required</StatusBadge>}
        />
        <AlertBanner tone="warning" title="Authentication Not Yet Active">
          Navigation options remain hidden until user authentication and
          server-enforced role permissions are connected.
        </AlertBanner>
      </div>
    </AppLayout>
  );
}

export interface AppProps {
  /** Optional initial preview role override (used in dev/tests only). */
  initialPreviewRole?: UserRole | string;
}

/**
 * Root application component.
 * Production builds expose only the signed-out fallback workspace without dev role switching
 * or synthetic personas; dev mode enables RolePreviewSwitcher and the isolated showcase query param.
 */
export function App({ initialPreviewRole = 'student' }: AppProps) {
  if (!import.meta.env.DEV) {
    return <SignedOutWorkspace />;
  }

  if (isDevShowcaseRequested()) {
    return <DesignSystemShowcase />;
  }

  return <DevRolePreviewApp initialPreviewRole={initialPreviewRole} />;
}

function DevRolePreviewApp({
  initialPreviewRole = 'student',
}: {
  initialPreviewRole?: UserRole | string;
}) {
  const [previewRole, setPreviewRole] = useState<string>(initialPreviewRole);
  const roleConfig = getRoleNavigation(previewRole);
  const [activeNavId, setActiveNavId] = useState<string>(
    roleConfig?.defaultNavId ?? 'dashboard',
  );

  const activeNavItem = resolveActiveNavItem(roleConfig, activeNavId);

  function handleRoleChange(nextRole: UserRole) {
    const nextConfig = getRoleNavigation(nextRole);
    setPreviewRole(nextRole);
    setActiveNavId(nextConfig?.defaultNavId ?? 'dashboard');
  }

  if (!roleConfig || !activeNavItem) {
    return <SignedOutWorkspace />;
  }

  return (
    <AppLayout
      portalName="Placement Management Portal"
      seasonLabel="Placement Season 2026–27"
      roleLabel={roleConfig.roleLabel}
      userName={roleConfig.previewPersonaName}
      headerActions={
        <RolePreviewSwitcher
          selectedRole={roleConfig.role}
          onChangeRole={handleRoleChange}
        />
      }
      sidebar={({ closeDrawer }) => (
        <SidebarNav
          items={roleConfig.items}
          activeItemId={activeNavItem.id}
          optionalNotice={roleConfig.optionalNotice}
          onSelectItem={(itemId) => {
            setActiveNavId(itemId);
            closeDrawer();
          }}
        />
      )}
    >
      <div className="space-y-6">
        <PageHeader
          breadcrumbs={[roleConfig.roleLabel, activeNavItem.label]}
          title={activeNavItem.label}
          subtitle={activeNavItem.summary}
          action={
            <StatusBadge tone={roleConfig.optionalNotice ? 'pending' : 'applied'}>
              {roleConfig.optionalNotice ? 'Policy Pending' : 'Preview View'}
            </StatusBadge>
          }
        />

        <AlertBanner
          tone={roleConfig.optionalNotice ? 'warning' : 'info'}
          title={
            roleConfig.optionalNotice
              ? 'Optional Portal Preview'
              : 'Development Role Navigation Preview'
          }
        >
          {roleConfig.optionalNotice ??
            'This navigation preview lets you inspect each role’s sidebar structure during frontend development. Real sign-in and permission checks will be enforced on the server.'}
        </AlertBanner>

        <Card>
          <CardHeader
            title="Selected Section"
            subtitle={`${roleConfig.roleLabel} navigation destination`}
          />
          <CardContent className="space-y-2 text-sm leading-6 text-[#475569]">
            <p>
              Active menu item:{' '}
              <span className="font-medium text-[#0F172A]">
                {activeNavItem.label}
              </span>
            </p>
            <p>
              Preview user:{' '}
              <span className="font-medium text-[#0F172A]">
                {roleConfig.previewPersonaName}
              </span>
            </p>
            <p>
              Full screens, data tables, and role-specific dashboard views for
              this section will be implemented in the upcoming frontend steps.
            </p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

export default App;
