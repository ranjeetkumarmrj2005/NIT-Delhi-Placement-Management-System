import { useState } from 'react';
import { ShieldCheck, Upload } from 'lucide-react';
import {
  AlertBanner,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  EmptyState,
  FormField,
  KpiCard,
  PageHeader,
  SkeletonCard,
  StatusBadge,
  TextInput,
} from './components';

const COLOR_SWATCHES = [
  { name: 'App Canvas', hex: '#F8FAFC', textDark: true },
  { name: 'Card Surface', hex: '#FFFFFF', textDark: true },
  { name: 'Border Hairline', hex: '#E2E8F0', textDark: true },
  { name: 'Navy Sidebar', hex: '#0F172A', textDark: false },
  { name: 'Sidebar Hover', hex: '#1E293B', textDark: false },
  { name: 'Sidebar Active', hex: '#1E3A8A', textDark: false },
  { name: 'Primary Accent', hex: '#2563EB', textDark: false },
  { name: 'Accent Hover', hex: '#1D4ED8', textDark: false },
];

/**
 * Neutral Stage 1 Task 1.2 showcase demonstrating design tokens and foundational primitives.
 */
export function App() {
  const [sampleCgpa, setSampleCgpa] = useState('8.42');

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="mx-auto max-w-[1360px] space-y-6 px-4 py-6 sm:px-6 lg:py-8">
        <PageHeader
          breadcrumbs={['Placement Management Portal', 'Stage 1', 'Design System']}
          title="Design System & Component Foundation"
          subtitle="Task 1.2 token showcase — neutral institutional prototype (synthetic preview data only)."
          action={
            <>
              <Button variant="secondary" size="sm">
                Reset Preview
              </Button>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />}
              >
                Primary Action
              </Button>
            </>
          }
        />

        <AlertBanner
          tone="info"
          title="Independent Development Prototype — Neutral Branding Only"
          action={<StatusBadge tone="pending">Task 1.2 Preview</StatusBadge>}
        >
          Typography uses <strong>Inter</strong> for UI text and{' '}
          <code className="font-mono">JetBrains Mono</code> with tabular numerals
          for roll numbers, CGPA values, and analytics counters. Full navigation
          shell and dashboards follow in Tasks 1.3–1.6.
        </AlertBanner>

        {/* Synthetic KPI Grid (Demonstrating separated unique vs offer metrics) */}
        <section aria-label="KPI metric primitives" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            label="Synthetic Registered"
            value="420"
            helper="Sample batch cohort"
            badge={<StatusBadge tone="neutral">Season 2026-27</StatusBadge>}
          />
          <KpiCard
            label="Academic Verified"
            value="390"
            helper="CGPA & backlog checked"
            badge={<StatusBadge tone="verified">Verified</StatusBadge>}
          />
          <KpiCard
            label="Unique Placed (Synth)"
            value="145"
            helper="Distinct students placed"
            badge={<StatusBadge tone="applied">Unique</StatusBadge>}
          />
          <KpiCard
            label="Total Offers (Synth)"
            value="178"
            helper="Counted separately from unique"
            badge={<StatusBadge tone="pending">Q30 Pending</StatusBadge>}
          />
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Palette & Sidebar Preview */}
          <Card>
            <CardHeader
              title="Color Palette & Deep Navy Sidebar Tokens"
              subtitle="WCAG AA light workspace paired with deep navy navigation surfaces"
            />
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {COLOR_SWATCHES.map((swatch) => (
                  <div
                    key={swatch.name}
                    className="overflow-hidden rounded-lg border border-[#E2E8F0]"
                  >
                    <div
                      className="h-12 w-full border-b border-[#E2E8F0]"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="bg-white p-2">
                      <p className="truncate text-xs font-medium text-[#0F172A]">
                        {swatch.name}
                      </p>
                      <p className="font-mono text-[11px] text-[#64748B]">
                        {swatch.hex}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-lg bg-[#0F172A] p-4 text-[#CBD5E1]">
                <p className="text-[11px] font-semibold tracking-wider text-[#94A3B8] uppercase">
                  Sidebar Surface Preview (#0F172A)
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <span className="rounded-md bg-[#1E3A8A] px-3 py-1.5 text-xs font-medium text-white">
                    Active Item (#1E3A8A)
                  </span>
                  <span className="rounded-md bg-[#1E293B] px-3 py-1.5 text-xs font-medium text-[#CBD5E1]">
                    Hover Item (#1E293B)
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Typography & Status Badges */}
          <Card>
            <CardHeader
              title="Typography Scale & Semantic Status Badges"
              subtitle="Consistent tones across verification, eligibility, and imports"
            />
            <CardContent className="space-y-5">
              <div className="space-y-2 border-b border-[#E2E8F0] pb-4">
                <p className="text-2xl leading-8 font-semibold text-[#0F172A]">
                  H1 Page Heading (24px / 600)
                </p>
                <p className="text-[18px] leading-[26px] font-semibold text-[#0F172A]">
                  H2 Section Heading (18px / 600)
                </p>
                <p className="text-sm leading-5 text-[#475569]">
                  Body copy (14px / 400) for forms, eligibility criteria, and
                  instructions.
                </p>
                <p className="font-mono text-sm text-[#0F172A] tabular-nums">
                  2024ECE901 · CGPA 8.42 · INR 45,000/mo · CTC 12.0 LPA
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <StatusBadge tone="verified">Verified</StatusBadge>
                <StatusBadge tone="applied">Shortlisted</StatusBadge>
                <StatusBadge tone="pending">Pending Confirmation (Q06)</StatusBadge>
                <StatusBadge tone="flagged">Flagged / Ineligible</StatusBadge>
                <StatusBadge tone="neutral">Read-Only Locked</StatusBadge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Buttons, Alerts & Form Field States */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader
              title="Buttons & Alert Banners"
              subtitle="Subtle 150ms hover states and accessible status alerts"
            />
            <CardContent className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Reject / Flag</Button>
                <Button variant="primary" isLoading>
                  Saving
                </Button>
                <Button
                  variant="secondary"
                  disabled
                  leftIcon={<Upload className="h-4 w-4" aria-hidden="true" />}
                >
                  Disabled
                </Button>
              </div>

              <AlertBanner tone="warning" title="Discrepancy Guard Active">
                Verification stays disabled until unresolved CGPA/backlog
                mismatches are addressed through authorized review.
              </AlertBanner>

              <AlertBanner tone="error" title="Validation Error Example">
                CGPA must be between 0.00 and 10.00. Invalid file types are
                rejected.
              </AlertBanner>
            </CardContent>
          </Card>

          <Card>
            <CardHeader
              title="Form Field States (Editable, Locked, Validation Error)"
              subtitle="Supports read-only submitted student profiles"
            />
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  id="demo-roll"
                  label="Roll Number (Locked)"
                  helperText="Read-only after registration submission"
                >
                  <TextInput
                    id="demo-roll"
                    value="2024ECE901"
                    readOnly
                    monospace
                  />
                </FormField>

                <FormField
                  id="demo-cgpa"
                  label="Current CGPA"
                  required
                  helperText="Editable input state (synthetic)"
                >
                  <TextInput
                    id="demo-cgpa"
                    value={sampleCgpa}
                    onChange={(e) => setSampleCgpa(e.target.value)}
                    monospace
                  />
                </FormField>
              </div>

              <FormField
                id="demo-error"
                label="Bonafide Reference"
                required
                error="Bonafide file must be PDF, JPG, or PNG."
              >
                <TextInput
                  id="demo-error"
                  defaultValue="invalid_archive.zip"
                  hasError
                />
              </FormField>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button variant="secondary" size="sm">
                Cancel
              </Button>
              <Button variant="primary" size="sm">
                Save Preview
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Loading & Empty Boundary States */}
        <section
          aria-label="Boundary states"
          className="grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          <SkeletonCard />
          <EmptyState
            title="No matching recruitment drives"
            description="Adjust your branch or job-type filters to view other opportunities."
            action={
              <Button variant="secondary" size="sm">
                Clear Filters
              </Button>
            }
          />
        </section>
      </div>
    </div>
  );
}

export default App;
