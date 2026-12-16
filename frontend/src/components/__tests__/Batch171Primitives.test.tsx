import { fireEvent, render, screen } from '@testing-library/react';
import { ArrowRight } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import {
  AccessDeniedState,
  Button,
  CheckboxField,
  ErrorState,
  FormErrorSummary,
  FormField,
  LoadingState,
  RadioGroupField,
  SearchInput,
  SelectInput,
  StatusBadge,
  StatusIndicator,
  TextInput,
} from '../index';

describe('Stage 1 Task 1.7 Batch 1.7.1 Reusable Primitives', () => {
  it('supports outline button variant, icon slots, fullWidth, and loading duplicate-submit protection', () => {
    const onSubmitClick = vi.fn();

    const { rerender } = render(
      <div>
        <Button
          variant="outline"
          fullWidth
          rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
        >
          Outline Action
        </Button>
        <Button variant="primary" isLoading onClick={onSubmitClick}>
          Saving Changes
        </Button>
      </div>,
    );

    const outlineBtn = screen.getByRole('button', { name: 'Outline Action' });
    expect(outlineBtn).toHaveClass('w-full', 'bg-transparent');

    const loadingBtn = screen.getByRole('button', { name: 'Saving Changes' });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn).toHaveAttribute('aria-busy', 'true');
    fireEvent.click(loadingBtn);
    expect(onSubmitClick).not.toHaveBeenCalled();

    rerender(
      <Button variant="primary" isLoading={false} onClick={onSubmitClick}>
        Save Changes
      </Button>,
    );
    const activeBtn = screen.getByRole('button', { name: 'Save Changes' });
    expect(activeBtn).toBeEnabled();
    fireEvent.click(activeBtn);
    expect(onSubmitClick).toHaveBeenCalledTimes(1);
  });

  it('supports optionalHint, loading inputs, clearable SearchInput, CheckboxField, RadioGroupField, and FormErrorSummary', () => {
    const onClear = vi.fn();
    const onRadioChange = vi.fn();
    const onDismissSummary = vi.fn();

    render(
      <div>
        <FormErrorSummary
          errors={[
            { fieldId: 'cgpa-field', message: 'Enter a valid CGPA value.' },
          ]}
          onDismiss={onDismissSummary}
        />

        <FormField
          id="cgpa-field"
          label="CGPA"
          optionalHint
          helperText="Optional helper"
        >
          <TextInput id="cgpa-field" isLoading defaultValue="8.40" />
        </FormField>

        <FormField id="type-field" label="Role Type">
          <SelectInput id="type-field" isLoading defaultValue="ft">
            <option value="ft">Full-Time</option>
          </SelectInput>
        </FormField>

        <FormField id="search-field" label="Search">
          <SearchInput
            id="search-field"
            value="Engineer"
            onChange={vi.fn()}
            onClear={onClear}
          />
        </FormField>

        <CheckboxField
          id="agree-check"
          label="Confirm synthetic data notice"
          description="Applies to local prototype previews only."
          error="Confirmation is required."
        />

        <RadioGroupField
          name="notice-mode"
          legend="Delivery Channel"
          value="portal"
          onChange={onRadioChange}
          options={[
            { value: 'portal', label: 'Portal Only' },
            { value: 'email', label: 'Portal & Email' },
            { value: 'disabled_opt', label: 'Disabled Choice', disabled: true },
          ]}
        />
      </div>,
    );

    expect(screen.getByText('(Optional)')).toBeInTheDocument();
    const cgpaInput = screen.getByLabelText(/CGPA/);
    expect(cgpaInput).toBeDisabled();
    expect(cgpaInput).toHaveAttribute('aria-busy', 'true');

    expect(screen.getByLabelText('Role Type')).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(onClear).toHaveBeenCalledTimes(1);

    const checkbox = screen.getByRole('checkbox', {
      name: /Confirm synthetic data notice/i,
    });
    expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Confirmation is required.')).toHaveAttribute(
      'role',
      'alert',
    );

    expect(
      screen.getByRole('group', { name: 'Delivery Channel' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Disabled Choice')).toBeDisabled();
    fireEvent.click(screen.getByLabelText('Portal & Email'));
    expect(onRadioChange).toHaveBeenCalledWith('email');

    const jumpLink = screen.getByRole('link', {
      name: 'Enter a valid CGPA value.',
    });
    expect(jumpLink).toHaveAttribute('href', '#cgpa-field');
    fireEvent.click(
      screen.getByRole('button', { name: 'Dismiss validation summary' }),
    );
    expect(onDismissSummary).toHaveBeenCalledTimes(1);
  });

  it('renders StatusBadge sizes and StatusIndicator presets with non-color icon cues', () => {
    render(
      <div>
        <StatusBadge tone="verified" size="sm">
          Small Verified
        </StatusBadge>
        <StatusIndicator status="pending" />
        <StatusIndicator status="verified" />
        <StatusIndicator status="approved" />
        <StatusIndicator status="rejected" />
        <StatusIndicator status="in_review" />
      </div>,
    );

    expect(screen.getByText('Small Verified').parentElement).toHaveClass(
      'text-[11px]',
    );
    for (const label of [
      'Pending',
      'Verified',
      'Approved',
      'Rejected',
      'In Review',
    ]) {
      const badge = screen.getByText(label).parentElement;
      expect(badge).toBeInTheDocument();
      expect(badge?.querySelector('svg')).not.toBeNull();
    }
  });

  it('renders accessible LoadingState, ErrorState, and AccessDeniedState boundary patterns', () => {
    const onRetry = vi.fn();
    const onDismiss = vi.fn();
    const onReturn = vi.fn();

    render(
      <div>
        <LoadingState variant="form" count={2} label="Loading form inputs" />
        <ErrorState
          title="Could not load records"
          description="Please retry your request."
          details={['Connection timed out.']}
          onRetry={onRetry}
          onDismiss={onDismiss}
        />
        <AccessDeniedState onReturn={onReturn} />
      </div>,
    );

    const loadingRegion = screen
      .getByText('Loading form inputs')
      .closest('[role="status"]');
    expect(loadingRegion).toHaveAttribute('aria-busy', 'true');

    expect(screen.getByRole('alert')).toHaveTextContent('Could not load records');
    expect(screen.getByText('Connection timed out.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Try Again' }));
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onDismiss).toHaveBeenCalledTimes(1);

    expect(screen.getByText('Access Restricted')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Return to Dashboard' }));
    expect(onReturn).toHaveBeenCalledTimes(1);
  });
});
