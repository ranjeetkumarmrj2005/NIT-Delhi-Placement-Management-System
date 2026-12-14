import { AlertBanner, PageHeader, StatusBadge } from './components';
import { AppLayout, SidebarNav } from './layouts';
import { DevPreviewHost, type DevPreviewScreen } from './pages/DevPreviewHost';
import type { UserRole } from './types/navigation';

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
 * Production builds return SignedOutWorkspace and sever DevPreviewHost via Vite resolveId boundary.
 */
export function App({
  initialPreviewRole = 'student',
  initialScreen = 'workspace',
}: AppProps) {
  if (!import.meta.env.DEV) {
    return <SignedOutWorkspace />;
  }

  return (
    <DevPreviewHost
      initialPreviewRole={initialPreviewRole}
      initialScreen={initialScreen}
      fallback={<SignedOutWorkspace />}
    />
  );
}

export default App;
