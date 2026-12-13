import {
  AlertBanner,
  Card,
  CardContent,
  CardHeader,
  PageHeader,
  StatusBadge,
} from './components';
import { AppLayout } from './layouts';
import { DesignSystemShowcase } from './pages/DesignSystemShowcase';

function isDevShowcaseRequested(): boolean {
  if (!import.meta.env.DEV || typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('dev') === 'design-system';
}

/**
 * Root application component rendering the main SaaS layout shell.
 * The developer-only component gallery stays isolated behind `?dev=design-system` in dev mode.
 */
export function App() {
  if (isDevShowcaseRequested()) {
    return <DesignSystemShowcase />;
  }

  return (
    <AppLayout
      portalName="Placement Management Portal"
      seasonLabel="Placement Season 2026–27"
      roleLabel="Portal Workspace"
      userName="Riya Sharma"
    >
      <div className="space-y-6">
        <PageHeader
          breadcrumbs={['Home', 'Overview']}
          title="Placement Workspace"
          subtitle="Centralized portal frame for student registration, recruitment drives, verification, and placement tracking."
          action={<StatusBadge tone="applied">Layout Ready</StatusBadge>}
        />

        <AlertBanner
          tone="info"
          title="Workspace Shell Initialized"
        >
          Role-specific navigation menus, login screens, and separate dashboards
          for students, coordinators, faculty, recruiters, and administrators
          will be connected in the upcoming UI steps.
        </AlertBanner>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card interactive>
            <CardHeader
              title="Structured Navigation"
              subtitle="Consistent sidebar and header across devices"
            />
            <CardContent className="text-sm leading-6 text-[#475569]">
              Desktop viewports keep the deep navy sidebar anchored on the left,
              while tablet and mobile screens provide an accessible slide-over
              navigation menu from the top bar.
            </CardContent>
          </Card>

          <Card interactive>
            <CardHeader
              title="Clean Content Workspace"
              subtitle="Designed for clear forms, tables, and status reviews"
            />
            <CardContent className="text-sm leading-6 text-[#475569]">
              Every role will receive its own focused dashboard and plain-English
              workflows without mixing student views with administrative tools.
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}

export default App;
