import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  AlertBanner,
  Button,
  Card,
  EmptyState,
  FormField,
  KpiCard,
  PageHeader,
  SkeletonCard,
  StatusBadge,
  TextInput,
} from '../index';
import { DesignSystemShowcase } from '../../pages/DesignSystemShowcase';

describe('Stage 1 Task 1.2 Design System & Foundational Components', () => {
  it('renders Button variants, disabled state, and loading busy state', () => {
    render(
      <div>
        <Button variant="primary">Apply</Button>
        <Button variant="secondary" isLoading>
          Submitting
        </Button>
        <Button variant="danger" disabled>
          Mark Verified
        </Button>
      </div>,
    );

    expect(screen.getByRole('button', { name: 'Apply' })).toBeEnabled();
    const loadingBtn = screen.getByRole('button', { name: 'Submitting' });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('button', { name: 'Mark Verified' })).toBeDisabled();
  });

  it('renders semantic StatusBadge and AlertBanner with accessible roles', () => {
    render(
      <div>
        <StatusBadge tone="verified">Verified</StatusBadge>
        <StatusBadge tone="pending">Pending Review</StatusBadge>
        <AlertBanner tone="error" title="Discrepancy Detected">
          Resolve CGPA mismatch before verification.
        </AlertBanner>
        <AlertBanner tone="info" title="Notice">
          Read-only after submission.
        </AlertBanner>
      </div>,
    );

    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Pending Review')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Discrepancy Detected');
    expect(screen.getByRole('status')).toHaveTextContent('Notice');
  });

  it('renders accessible FormField states including read-only and inline errors', () => {
    render(
      <div>
        <FormField id="roll-no" label="Roll Number">
          <TextInput id="roll-no" value="2024ECE901" readOnly monospace />
        </FormField>
        <FormField id="cgpa" label="CGPA" required error="Invalid CGPA">
          <TextInput id="cgpa" defaultValue="12.5" hasError />
        </FormField>
      </div>,
    );

    const rollInput = screen.getByLabelText('Roll Number');
    expect(rollInput).toHaveAttribute('readonly');
    const cgpaInput = screen.getByLabelText(/CGPA/);
    expect(cgpaInput).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid CGPA');
  });

  it('renders Card, KpiCard, PageHeader, SkeletonCard, and EmptyState primitives', () => {
    render(
      <div>
        <PageHeader title="Header Title" breadcrumbs={['Home', 'Section']} />
        <Card>Card Body</Card>
        <KpiCard
          label="Flagged Discrepancies"
          value={3}
          badge={<StatusBadge tone="flagged">Pending Verification</StatusBadge>}
        />
        <SkeletonCard />
        <EmptyState title="No Drives" description="Try clearing filters." />
      </div>,
    );

    expect(screen.getByText('Header Title')).toBeInTheDocument();
    expect(screen.getByText('Card Body')).toBeInTheDocument();

    const labelEl = screen.getByText('Flagged Discrepancies');
    const valueEl = screen.getByText('3');
    const badgeEl = screen.getByText('Pending Verification');
    expect(labelEl).toBeInTheDocument();
    expect(valueEl).toBeInTheDocument();
    expect(badgeEl).toBeInTheDocument();
    // Badge sits in the KPI value row so it never squeezes the label row
    expect(labelEl.parentElement).not.toContainElement(badgeEl);
    expect(valueEl.parentElement).toContainElement(badgeEl);

    expect(screen.getByText('No Drives')).toBeInTheDocument();
  });

  it('renders the isolated developer DesignSystemShowcase organized into Batch 1.7.1 sections without official endorsement claims', () => {
    render(<DesignSystemShowcase />);

    expect(
      screen.getByText('Design System & Component Foundation'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Task 1.7 Component Showcase'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Developer-Only Component Showcase — Neutral Branding Only'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /1\. Form Controls & Validation States/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /2\. Button Variants & Interaction States/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /3\. Status Indicators/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /4\. Empty, Loading, Error & Access Boundary States/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /5\. Data Table & Filter Bar/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /6\. Confirmation Modal/i,
      }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/officially endorsed/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\bQ\d{2}\b/)).not.toBeInTheDocument();
  });
});
