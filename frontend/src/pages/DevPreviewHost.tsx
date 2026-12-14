import { useState, type ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  AlertBanner,
  Button,
  Card,
  CardContent,
  CardHeader,
  PageHeader,
  StatusBadge,
} from '../components';
import {
  AppLayout,
  AuthLayout,
  SidebarNav,
  getRoleNavigation,
  resolveActiveNavItem,
} from '../layouts';
import type { UserRole } from '../types/navigation';
import { DesignSystemShowcase } from './DesignSystemShowcase';
import { DevPreviewPanel, type DevPreviewScreen } from './DevPreviewPanel';
import { LoginPage } from './LoginPage';
import { RecruiterRegistrationPage } from './RecruiterRegistrationPage';
import { StudentRegistrationPage } from './StudentRegistrationPage';
import { RoleDashboardPreview } from './dashboards';

export type { DevPreviewScreen };

function isDevShowcaseRequested(): boolean {
  if (!import.meta.env.DEV || typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('dev') === 'design-system';
}

export interface DevPreviewHostProps {
  initialPreviewRole?: UserRole | string;
  initialScreen?: DevPreviewScreen;
  fallback: ReactNode;
}

/**
 * Development-only host orchestrating Stage 1 UI previews (Role Dashboards, Auth Screens,
 * DevPreviewPanel, and isolated DesignSystemShowcase). Stripped at Vite resolve-time in production builds.
 */
export function DevPreviewHost({
  initialPreviewRole = 'student',
  initialScreen = 'workspace',
  fallback,
}: DevPreviewHostProps) {
  if (isDevShowcaseRequested()) {
    return <DesignSystemShowcase />;
  }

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

  const activeRoleForPanel: UserRole = roleConfig?.role ?? 'student';
  const isDashboardView = activeNavItem?.id === 'dashboard';
  const dashboardCanvasClassName = isDashboardView ? 'bg-[#F1F5F9]' : undefined;

  let activeContent: ReactNode;

  if (screen === 'login') {
    activeContent = (
      <AuthLayout maxWidth="sm">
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
  } else if (screen === 'student-registration') {
    activeContent = (
      <AuthLayout maxWidth="lg">
        <StudentRegistrationPage onNavigateLogin={() => setScreen('login')} />
      </AuthLayout>
    );
  } else if (screen === 'recruiter-registration') {
    activeContent = (
      <AuthLayout maxWidth="lg">
        <RecruiterRegistrationPage
          onNavigateLogin={() => setScreen('login')}
        />
      </AuthLayout>
    );
  } else {
    if (!roleConfig || !activeNavItem) {
      return <>{fallback}</>;
    }

    activeContent = (
      <AppLayout
        portalName="Placement Management Portal"
        seasonLabel="Placement Season 2026–27"
        roleLabel={roleConfig.roleLabel}
        userName={roleConfig.previewPersonaName}
        canvasClassName={dashboardCanvasClassName}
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
        {isDashboardView ? (
          <RoleDashboardPreview
            role={roleConfig.role}
            onNavigateSection={(targetNavId) => setActiveNavId(targetNavId)}
          />
        ) : (
          <div className="space-y-6">
            <PageHeader
              breadcrumbs={[roleConfig.roleLabel, activeNavItem.label]}
              title={activeNavItem.label}
              subtitle={activeNavItem.summary}
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
                  onClick={() => setActiveNavId('dashboard')}
                >
                  Back to Dashboard
                </Button>
              }
            />

            <AlertBanner
              tone={roleConfig.optionalNotice ? 'warning' : 'info'}
              title={
                roleConfig.optionalNotice
                  ? 'Optional Portal Preview'
                  : 'Section Not Yet Active'
              }
            >
              {roleConfig.optionalNotice ??
                'This page is a temporary navigation placeholder. Full tools and workflows for this section will be enabled in upcoming stages.'}
            </AlertBanner>

            <Card>
              <CardHeader
                title={activeNavItem.label}
                subtitle="Temporary placeholder for an upcoming workspace section"
                action={<StatusBadge tone="neutral">Coming Soon</StatusBadge>}
              />
              <CardContent className="space-y-4 text-sm leading-6 text-[#475569]">
                <p>{activeNavItem.summary}</p>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
                  <p className="text-[13px] text-[#64748B]">
                    Preview context: {roleConfig.roleLabel}
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setActiveNavId('dashboard')}
                  >
                    Return to Dashboard
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </AppLayout>
    );
  }

  return (
    <>
      {activeContent}
      <DevPreviewPanel
        screen={screen}
        onChangeScreen={setScreen}
        selectedRole={activeRoleForPanel}
        onChangeRole={handleRoleChange}
      />
    </>
  );
}
