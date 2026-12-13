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
  AuthLayout,
  RolePreviewSwitcher,
  SidebarNav,
  getRoleNavigation,
  resolveActiveNavItem,
} from './layouts';
import { DesignSystemShowcase } from './pages/DesignSystemShowcase';
import { LoginPage } from './pages/LoginPage';
import { RecruiterRegistrationPage } from './pages/RecruiterRegistrationPage';
import { StudentRegistrationPage } from './pages/StudentRegistrationPage';
import type { AuthScreenView } from './types/authRegistration';
import type { UserRole } from './types/navigation';

export type DevPreviewScreen = 'workspace' | AuthScreenView;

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
  /** Optional initial preview screen override (used in dev/tests only). */
  initialScreen?: DevPreviewScreen;
}

/**
 * Root application component.
 * Production builds expose only the signed-out fallback workspace without dev screen/role switchers
 * or synthetic personas; dev mode enables Task 1.4/1.5 previews and the isolated showcase query param.
 */
export function App({
  initialPreviewRole = 'student',
  initialScreen = 'workspace',
}: AppProps) {
  if (!import.meta.env.DEV) {
    return <SignedOutWorkspace />;
  }

  if (isDevShowcaseRequested()) {
    return <DesignSystemShowcase />;
  }

  return (
    <DevPreviewShell
      initialPreviewRole={initialPreviewRole}
      initialScreen={initialScreen}
    />
  );
}

function DevScreenSelector({
  screen,
  onChangeScreen,
}: {
  screen: DevPreviewScreen;
  onChangeScreen: (next: DevPreviewScreen) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="dev-screen-preview-select" className="sr-only">
        Preview screen (development only)
      </label>
      <select
        id="dev-screen-preview-select"
        aria-label="Preview screen (development only)"
        value={screen}
        onChange={(event) =>
          onChangeScreen(event.target.value as DevPreviewScreen)
        }
        className="h-9 max-w-[140px] truncate rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-xs font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:max-w-none"
      >
        <option value="workspace">Role Workspace</option>
        <option value="login">Sign In Page</option>
        <option value="student-registration">Student Registration</option>
        <option value="recruiter-registration">Recruiter Request</option>
      </select>
    </div>
  );
}

function DevPreviewShell({
  initialPreviewRole = 'student',
  initialScreen = 'workspace',
}: {
  initialPreviewRole?: UserRole | string;
  initialScreen?: DevPreviewScreen;
}) {
  const [screen, setScreen] = useState<DevPreviewScreen>(initialScreen);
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

  if (screen === 'login') {
    return (
      <AuthLayout
        maxWidth="sm"
        headerAction={
          <DevScreenSelector screen={screen} onChangeScreen={setScreen} />
        }
      >
        <LoginPage
          onNavigateStudentRegistration={() =>
            setScreen('student-registration')
          }
          onNavigateRecruiterRegistration={() =>
            setScreen('recruiter-registration')
          }
        />
      </AuthLayout>
    );
  }

  if (screen === 'student-registration') {
    return (
      <AuthLayout
        maxWidth="lg"
        headerAction={
          <DevScreenSelector screen={screen} onChangeScreen={setScreen} />
        }
      >
        <StudentRegistrationPage onNavigateLogin={() => setScreen('login')} />
      </AuthLayout>
    );
  }

  if (screen === 'recruiter-registration') {
    return (
      <AuthLayout
        maxWidth="lg"
        headerAction={
          <DevScreenSelector screen={screen} onChangeScreen={setScreen} />
        }
      >
        <RecruiterRegistrationPage
          onNavigateLogin={() => setScreen('login')}
        />
      </AuthLayout>
    );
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
        <div className="flex items-center gap-2">
          <DevScreenSelector screen={screen} onChangeScreen={setScreen} />
          <RolePreviewSwitcher
            selectedRole={roleConfig.role}
            onChangeRole={handleRoleChange}
          />
        </div>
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
