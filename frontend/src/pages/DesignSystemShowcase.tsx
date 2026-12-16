import { useState } from 'react';
import { ArrowRight, ShieldCheck, Upload } from 'lucide-react';
import {
  AccessDeniedState,
  AlertBanner,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CheckboxField,
  ConfirmationModal,
  DataTable,
  EmptyState,
  ErrorState,
  FilterBar,
  FormErrorSummary,
  FormField,
  LoadingState,
  PageHeader,
  RadioGroupField,
  SearchInput,
  SelectInput,
  StatusBadge,
  StatusIndicator,
  TextareaInput,
  TextInput,
  type StatusPresetKey,
} from '../components';

interface ShowcaseDriveRow {
  id: string;
  companyName: string;
  roleTitle: string;
  opportunityType: 'Internship' | 'Full-Time';
  compensation: string;
  coordinatorNote: string;
  status: StatusPresetKey;
}

const SHOWCASE_TABLE_ROWS: readonly ShowcaseDriveRow[] = [
  {
    id: 'row-1',
    companyName: 'Apex Systems Pvt. Ltd.',
    roleTitle: 'Software Engineer Intern',
    opportunityType: 'Internship',
    compensation: 'INR 45,000 / month',
    coordinatorNote: 'Direct T&P coordination',
    status: 'verified',
  },
  {
    id: 'row-2',
    companyName: 'CloudWave Labs',
    roleTitle: 'Associate Analyst',
    opportunityType: 'Full-Time',
    compensation: '12.0 LPA (Annual CTC)',
    coordinatorNote: 'Pending approval',
    status: 'in_review',
  },
  {
    id: 'row-3',
    companyName: 'DataCore Technologies',
    roleTitle: 'Backend Trainee',
    opportunityType: 'Full-Time',
    compensation: '10.5 LPA (Annual CTC)',
    coordinatorNote: 'Shortlist draft uploaded',
    status: 'pending',
  },
];

/**
 * Developer-only component showcase for Task 1.7 visual inspection (`?dev=design-system`).
 * Strictly excluded from production application navigation and production bundles.
 */
export function DesignSystemShowcase() {
  const [sampleCgpa, setSampleCgpa] = useState('8.42');
  const [searchQuery, setSearchQuery] = useState('Software Intern');
  const [confirmed, setConfirmed] = useState(true);
  const [channelMode, setChannelMode] = useState('in_portal');
  const [showErrorSummary, setShowErrorSummary] = useState(true);
  const [isSubmittingDemo, setIsSubmittingDemo] = useState(false);
  const [submitCount, setSubmitCount] = useState(0);
  const [loadingVariant, setLoadingVariant] = useState<'cards' | 'list' | 'form'>(
    'cards',
  );
  const [errorVisible, setErrorVisible] = useState(true);
  const [tableSearch, setTableSearch] = useState('');
  const [tableStatusFilter, setTableStatusFilter] = useState('all');
  const [tableRoleView, setTableRoleView] = useState<'student' | 'coordinator'>(
    'student',
  );
  const [tableMode, setTableMode] = useState<
    'ready' | 'loading' | 'error' | 'empty' | 'disabled'
  >('ready');
  const [modalToneOpen, setModalToneOpen] = useState<
    'default' | 'warning' | 'danger' | 'long' | null
  >(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalActionNote, setModalActionNote] = useState(
    'Verified synthetic entry for preview.',
  );
  const [lastModalOutcome, setLastModalOutcome] = useState(
    'No modal action confirmed yet.',
  );

  const filteredTableRows =
    tableMode === 'empty'
      ? []
      : SHOWCASE_TABLE_ROWS.filter((row) => {
          const matchesQuery =
            tableSearch.trim().length === 0 ||
            `${row.companyName} ${row.roleTitle}`
              .toLowerCase()
              .includes(tableSearch.trim().toLowerCase());
          const matchesStatus =
            tableStatusFilter === 'all' || row.status === tableStatusFilter;
          return matchesQuery && matchesStatus;
        });

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#0F172A]">
      <div className="mx-auto max-w-[1360px] space-y-6 px-4 py-6 sm:px-8 lg:py-8">
        <PageHeader
          breadcrumbs={[
            'Placement Management Portal',
            'Developer Reference',
            'Task 1.7 Component Showcase',
          ]}
          title="Design System & Component Foundation"
          subtitle="Organized Task 1.7 gallery for forms, buttons, status indicators, tables, and confirmation modals (synthetic preview data only)."
          action={
            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSampleCgpa('8.42');
                  setSearchQuery('Software Intern');
                  setConfirmed(true);
                  setShowErrorSummary(true);
                  setErrorVisible(true);
                  setSubmitCount(0);
                  setIsSubmittingDemo(false);
                }}
              >
                Reset Showcase
              </Button>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />}
              >
                Preview Action
              </Button>
            </div>
          }
        />

        <AlertBanner
          tone="info"
          compact
          title="Developer-Only Component Showcase — Neutral Branding Only"
          action={<StatusIndicator status="in_review" size="sm" />}
        >
          Accessible via <code className="font-mono">?dev=design-system</code> in
          development only and completely excluded from production builds.
        </AlertBanner>

        {/* 1. Form Controls & Validation States */}
        <section aria-labelledby="showcase-forms-heading" className="space-y-4">
          <h2
            id="showcase-forms-heading"
            className="text-lg font-semibold text-[#0F172A]"
          >
            1. Form Controls &amp; Validation States
          </h2>

          <Card>
            <CardHeader
              title="Inputs, Selection Controls & Validation Summary"
              subtitle="Supports required, optional, read-only locked, loading, disabled, and inline error states"
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowErrorSummary((prev) => !prev)}
                >
                  {showErrorSummary ? 'Hide Error Summary' : 'Show Error Summary'}
                </Button>
              }
            />
            <CardContent className="space-y-5">
              {showErrorSummary && (
                <FormErrorSummary
                  errors={[
                    {
                      fieldId: 'demo-error-input',
                      message:
                        'Uploaded bonafide reference must be a PDF, JPG, or PNG file.',
                    },
                    {
                      fieldId: 'demo-notes',
                      message:
                        'Review notes should describe any discrepancy clearly.',
                    },
                  ]}
                  onDismiss={() => setShowErrorSummary(false)}
                />
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                  helperText="Editable tabular-numeral input"
                >
                  <TextInput
                    id="demo-cgpa"
                    value={sampleCgpa}
                    onChange={(e) => setSampleCgpa(e.target.value)}
                    monospace
                  />
                </FormField>

                <FormField
                  id="demo-loading-input"
                  label="Verification Reference"
                  optionalHint
                  helperText="Loading input disables edits safely"
                >
                  <TextInput
                    id="demo-loading-input"
                    defaultValue="Checking record..."
                    isLoading
                  />
                </FormField>

                <FormField
                  id="demo-search-input"
                  label="Search Opportunities"
                  optionalHint
                  helperText="Includes leading icon and clear action"
                >
                  <SearchInput
                    id="demo-search-input"
                    placeholder="Filter by role or company..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onClear={() => setSearchQuery('')}
                  />
                </FormField>

                <FormField
                  id="demo-select"
                  label="Opportunity Type"
                  required
                >
                  <SelectInput id="demo-select" defaultValue="internship">
                    <option value="internship">Internship</option>
                    <option value="full_time">Full-Time Role</option>
                  </SelectInput>
                </FormField>

                <FormField
                  id="demo-error-input"
                  label="Bonafide Document"
                  required
                  error="Bonafide file must be PDF, JPG, or PNG."
                >
                  <TextInput
                    id="demo-error-input"
                    defaultValue="invalid_archive.zip"
                    hasError
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <RadioGroupField
                  name="demo-channel"
                  legend="Review Delivery Preference"
                  orientation="horizontal"
                  value={channelMode}
                  onChange={setChannelMode}
                  helperText="Radio options support clear labels and optional hints."
                  options={[
                    {
                      value: 'in_portal',
                      label: 'In-Portal Notice',
                      description: 'Standard dashboard update.',
                    },
                    {
                      value: 'archived',
                      label: 'Disabled Option',
                      description: 'Example unavailable selection.',
                      disabled: true,
                    },
                  ]}
                />

                <div className="space-y-3">
                  <CheckboxField
                    id="demo-confirm-check"
                    label="I confirm these synthetic entries are accurate"
                    description="Uses native keyboard and label-binding semantics."
                    checked={confirmed}
                    onChange={(e) => setConfirmed(e.target.checked)}
                  />
                  <FormField
                    id="demo-notes"
                    label="Reviewer Notes"
                    optionalHint
                    helperText="Disabled example shown below alongside editable textarea."
                  >
                    <TextareaInput
                      id="demo-notes"
                      placeholder="Add clear plain-English observations..."
                      defaultValue=""
                    />
                  </FormField>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 2. Button Variants & Interaction States */}
        <section aria-labelledby="showcase-buttons-heading" className="space-y-4">
          <h2
            id="showcase-buttons-heading"
            className="text-lg font-semibold text-[#0F172A]"
          >
            2. Button Variants &amp; Interaction States
          </h2>

          <Card>
            <CardHeader
              title="Variants, Sizes, Icons & Duplicate-Click Loading Guard"
              subtitle="Loading buttons remain disabled and ignore extra clicks"
            />
            <CardContent className="space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Destructive</Button>
                <Button
                  variant="primary"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Continue
                </Button>
                <Button
                  variant="secondary"
                  disabled
                  leftIcon={<Upload className="h-4 w-4" aria-hidden="true" />}
                >
                  Disabled
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 border-t border-[#E2E8F0] pt-4">
                <Button variant="primary" size="sm">
                  Small (sm)
                </Button>
                <Button variant="primary" size="md">
                  Medium (md)
                </Button>
                <Button variant="primary" size="lg">
                  Large (lg)
                </Button>
              </div>
            </CardContent>
            <CardFooter className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-[13px] text-[#475569]">
                Loading-guard demo clicks recorded:{' '}
                <strong className="font-mono text-[#0F172A] tabular-nums">
                  {submitCount}
                </strong>
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsSubmittingDemo((prev) => !prev)}
                >
                  {isSubmittingDemo ? 'Stop Loading State' : 'Simulate Loading'}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  isLoading={isSubmittingDemo}
                  onClick={() => setSubmitCount((c) => c + 1)}
                >
                  {isSubmittingDemo ? 'Submitting...' : 'Test Submit Click'}
                </Button>
              </div>
            </CardFooter>
          </Card>
        </section>

        {/* 3. Status Indicators */}
        <section aria-labelledby="showcase-status-heading" className="space-y-4">
          <h2
            id="showcase-status-heading"
            className="text-lg font-semibold text-[#0F172A]"
          >
            3. Status Indicators
          </h2>

          <Card>
            <CardHeader
              title="Semantic Status Badges & Preset Indicators"
              subtitle="Icons/dots and clear text labels ensure status never depends on color alone"
            />
            <CardContent className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusIndicator status="pending" />
                <StatusIndicator status="in_review" />
                <StatusIndicator status="verified" />
                <StatusIndicator status="approved" />
                <StatusIndicator status="rejected" />
              </div>

              <div className="flex flex-wrap items-center gap-2.5 border-t border-[#E2E8F0] pt-4">
                <StatusBadge tone="verified" size="sm">
                  Verified (sm)
                </StatusBadge>
                <StatusBadge tone="pending" size="sm">
                  Pending (sm)
                </StatusBadge>
                <StatusBadge tone="applied" size="sm">
                  In Review (sm)
                </StatusBadge>
                <StatusBadge tone="flagged" size="sm">
                  Needs Review (sm)
                </StatusBadge>
                <StatusBadge tone="neutral" size="sm">
                  Locked (sm)
                </StatusBadge>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 4. Empty, Loading, Error & Access Boundary States */}
        <section aria-labelledby="showcase-boundary-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id="showcase-boundary-heading"
              className="text-lg font-semibold text-[#0F172A]"
            >
              4. Empty, Loading, Error &amp; Access Boundary States
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              {(['cards', 'list', 'form'] as const).map((variant) => (
                <Button
                  key={variant}
                  variant={loadingVariant === variant ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setLoadingVariant(variant)}
                >
                  Skeleton: {variant}
                </Button>
              ))}
            </div>
          </div>

          <LoadingState
            variant={loadingVariant}
            count={loadingVariant === 'cards' ? 3 : 2}
            label={`Loading ${loadingVariant} preview`}
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <EmptyState
              title="No matching opportunities"
              description="Adjust your search term or clear active filters to browse published drives."
              action={
                <Button variant="secondary" size="sm">
                  Clear Filters
                </Button>
              }
            />

            {errorVisible ? (
              <ErrorState
                title="Unable to load placement records"
                description="The preview encountered a temporary problem retrieving this section."
                details={[
                  'Verify your connection and try refreshing.',
                  'Contact support if this message persists.',
                ]}
                onRetry={() => setErrorVisible(true)}
                onDismiss={() => setErrorVisible(false)}
              />
            ) : (
              <Card className="flex flex-col items-center justify-center p-6 text-center">
                <p className="text-sm text-[#475569]">Error state dismissed.</p>
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-3"
                  onClick={() => setErrorVisible(true)}
                >
                  Restore Error Example
                </Button>
              </Card>
            )}

            <AccessDeniedState
              description="This section is limited to authorized coordinators. Return to your workspace dashboard."
              onReturn={() => setErrorVisible(true)}
            />
          </div>
        </section>

        {/* 5. Data Table & Filter Bar (Batch 1.7.2) */}
        <section aria-labelledby="showcase-table-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id="showcase-table-heading"
              className="text-lg font-semibold text-[#0F172A]"
            >
              5. Data Table &amp; Filter Bar
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              {(['ready', 'loading', 'error', 'empty', 'disabled'] as const).map(
                (mode) => (
                  <Button
                    key={mode}
                    variant={tableMode === mode ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setTableMode(mode)}
                  >
                    State: {mode}
                  </Button>
                ),
              )}
              <Button
                variant={tableRoleView === 'coordinator' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() =>
                  setTableRoleView((prev) =>
                    prev === 'student' ? 'coordinator' : 'student',
                  )
                }
              >
                Columns: {tableRoleView === 'student' ? 'Student' : 'Staff'}
              </Button>
            </div>
          </div>

          <FilterBar
            searchId="showcase-table-search"
            searchLabel="Search synthetic drives"
            searchPlaceholder="Search company or role..."
            searchValue={tableSearch}
            onSearchChange={setTableSearch}
            isLoading={tableMode === 'loading'}
            disabled={tableMode === 'disabled'}
            filters={[
              {
                id: 'showcase-status-filter',
                label: 'Filter by status',
                value: tableStatusFilter,
                onChange: setTableStatusFilter,
                options: [
                  { value: 'all', label: 'All Statuses' },
                  { value: 'verified', label: 'Verified' },
                  { value: 'in_review', label: 'In Review' },
                  { value: 'pending', label: 'Pending' },
                ],
              },
            ]}
            onClearFilters={() => {
              setTableSearch('');
              setTableStatusFilter('all');
            }}
            resultSummary={`${filteredTableRows.length} of ${SHOWCASE_TABLE_ROWS.length} shown`}
          />

          <DataTable
            ariaLabel="Synthetic recruitment drives showcase table"
            caption="Reusable DataTable preview showing role-filtered columns"
            rows={filteredTableRows}
            getRowKey={(row) => row.id}
            isLoading={tableMode === 'loading'}
            disabled={tableMode === 'disabled'}
            error={
              tableMode === 'error'
                ? {
                    title: 'Could not refresh table rows',
                    description:
                      'Temporary network issue while fetching preview rows.',
                    onRetry: () => setTableMode('ready'),
                  }
                : null
            }
            emptyState={{
              title: 'No drives match these filters',
              description:
                'Clear your search query or status filter to inspect sample rows again.',
              action: (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setTableSearch('');
                    setTableStatusFilter('all');
                    setTableMode('ready');
                  }}
                >
                  Reset Table Filters
                </Button>
              ),
            }}
            columns={[
              {
                key: 'company',
                header: 'Company & Role',
                render: (row) => (
                  <div>
                    <p className="font-semibold text-[#0F172A]">
                      {row.companyName}
                    </p>
                    <p className="text-[13px] text-[#475569]">
                      {row.roleTitle} • {row.opportunityType}
                    </p>
                  </div>
                ),
              },
              {
                key: 'compensation',
                header: 'Compensation',
                monospace: true,
                render: (row) => row.compensation,
              },
              {
                key: 'staffNote',
                header: 'Staff Coordination Note',
                hidden: tableRoleView === 'student',
                render: (row) => (
                  <span className="text-[13px] text-[#475569]">
                    {row.coordinatorNote}
                  </span>
                ),
              },
              {
                key: 'status',
                header: 'Status',
                align: 'right',
                render: (row) => (
                  <StatusIndicator status={row.status} size="sm" />
                ),
              },
            ]}
          />
        </section>

        {/* 6. Confirmation Modal (Batch 1.7.3) */}
        <section aria-labelledby="showcase-modal-heading" className="space-y-4">
          <h2
            id="showcase-modal-heading"
            className="text-lg font-semibold text-[#0F172A]"
          >
            6. Confirmation Modal
          </h2>

          <Card>
            <CardHeader
              title="Accessible Dialogs for Irreversible or Policy-Sensitive Actions"
              subtitle="Keyboard focus trap, Escape/backdrop dismissal, background inert isolation, and duplicate-submit protection"
            />
            <CardContent className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setModalLoading(false);
                    setModalToneOpen('default');
                  }}
                >
                  Open Standard Confirm
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setModalLoading(false);
                    setModalToneOpen('warning');
                  }}
                >
                  Open Warning With Note
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    setModalLoading(false);
                    setModalToneOpen('danger');
                  }}
                >
                  Open Destructive Confirm
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setModalLoading(false);
                    setModalToneOpen('long');
                  }}
                >
                  Open Long Description
                </Button>
              </div>
              <p className="text-[13px] text-[#475569]">
                Last preview result:{' '}
                <span className="font-medium text-[#0F172A]">
                  {lastModalOutcome}
                </span>
              </p>
            </CardContent>
          </Card>

          <ConfirmationModal
            isOpen={modalToneOpen === 'default'}
            tone="default"
            title="Confirm Synthetic Preview Action"
            description="This demonstrates a standard accessible confirmation dialog before proceeding with an action."
            confirmLabel="Proceed"
            onCancel={() => {
              setModalToneOpen(null);
              setLastModalOutcome('Cancelled standard confirmation modal.');
            }}
            onConfirm={() => {
              setModalToneOpen(null);
              setLastModalOutcome('Confirmed standard modal preview.');
            }}
          />

          <ConfirmationModal
            isOpen={modalToneOpen === 'warning'}
            tone="warning"
            title="Confirm Action With Recorded Note"
            description="Optional structured details or justification notes can be required before confirming."
            confirmLabel="Save & Confirm"
            confirmDisabled={modalActionNote.trim().length === 0}
            onCancel={() => {
              setModalToneOpen(null);
              setLastModalOutcome('Cancelled warning confirmation modal.');
            }}
            onConfirm={() => {
              setModalToneOpen(null);
              setLastModalOutcome(
                `Confirmed with note: "${modalActionNote.trim()}"`,
              );
            }}
          >
            <FormField
              id="showcase-modal-note"
              label="Reason / Preview Note"
              required
              helperText="Confirm stays disabled if left blank."
            >
              <TextareaInput
                id="showcase-modal-note"
                value={modalActionNote}
                onChange={(event) => setModalActionNote(event.target.value)}
              />
            </FormField>
          </ConfirmationModal>

          <ConfirmationModal
            isOpen={modalToneOpen === 'danger'}
            tone="danger"
            title="Flag or Deactivate Synthetic Item?"
            description="Destructive actions isolate background content, keep focus on non-destructive controls first, and guard against duplicate clicks while loading."
            confirmLabel={modalLoading ? 'Processing...' : 'Confirm Action'}
            isLoading={modalLoading}
            onCancel={() => {
              setModalLoading(false);
              setModalToneOpen(null);
              setLastModalOutcome('Cancelled destructive modal preview.');
            }}
            onConfirm={() => {
              setModalLoading(true);
              setLastModalOutcome(
                'Destructive modal entered loading state (click Stop Loading below or close when complete).',
              );
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-[13px] text-[#991B1B]">
              <span>Toggle loading lock to inspect duplicate-click guard:</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setModalLoading((prev) => !prev)}
              >
                {modalLoading ? 'Release Loading' : 'Simulate Loading'}
              </Button>
            </div>
          </ConfirmationModal>

          <ConfirmationModal
            isOpen={modalToneOpen === 'long'}
            tone="default"
            title="Confirm Multi-Step Preview Notice"
            description="Synthetic preview checklist item 1: Confirm that profile details, academic semester records, and uploaded supporting documents match official records before continuing. Synthetic preview checklist item 2: Eligibility status indicators reflect current drive parameters and pending institutional verification checks without exposing private coordinator or HR contact details. Synthetic preview checklist item 3: When reviewing multi-round drive updates or Excel shortlist imports, verify roll-number matching summaries and unresolved warning rows before applying updates. Synthetic preview checklist item 4: All records shown in this gallery are synthetic frontend placeholders designed solely to verify vertical body scrolling while keeping the dialog header title, close control, and Cancel/Acknowledge footer buttons pinned and accessible at 320 by 568 mobile viewports. Synthetic preview checklist item 5: Additional overflow lines ensure vertical scrolling activates reliably across narrow and short browser heights without clipping text or expanding past the viewport frame."
            confirmLabel="Acknowledge"
            onCancel={() => {
              setModalToneOpen(null);
              setLastModalOutcome('Cancelled long-description modal preview.');
            }}
            onConfirm={() => {
              setModalToneOpen(null);
              setLastModalOutcome('Confirmed long-description modal preview.');
            }}
          />
        </section>
      </div>
    </div>
  );
}
