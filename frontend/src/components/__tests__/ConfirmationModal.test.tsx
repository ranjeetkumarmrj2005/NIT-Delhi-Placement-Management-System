import { useState } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ConfirmationModal } from '../index';

describe('Stage 1 Task 1.7 Batch 1.7.3 ConfirmationModal', () => {
  it('renders nothing when closed and isolates background, locks scroll, traps Tab/Shift+Tab, and restores focus on close', () => {
    function Harness() {
      const [open, setOpen] = useState(false);

      return (
        <div>
          <button type="button" onClick={() => setOpen(true)}>
            Trigger Modal
          </button>
          <ConfirmationModal
            isOpen={open}
            title="Confirm Drive Publish"
            description="Students matching verified criteria will see this announcement."
            confirmLabel="Publish Drive"
            cancelLabel="Keep Draft"
            onCancel={() => setOpen(false)}
            onConfirm={() => setOpen(false)}
          />
        </div>
      );
    }

    const { container } = render(<Harness />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const triggerBtn = screen.getByRole('button', { name: 'Trigger Modal' });
    triggerBtn.focus();
    fireEvent.click(triggerBtn);

    const dialog = screen.getByRole('dialog', { name: 'Confirm Drive Publish' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveTextContent(
      'Students matching verified criteria will see this announcement.',
    );
    expect(document.body.style.overflow).toBe('hidden');
    expect(container).toHaveAttribute('inert');
    expect(container).toHaveAttribute('aria-hidden', 'true');

    const closeBtn = within(dialog).getByRole('button', {
      name: 'Close confirmation dialog',
    });
    const cancelBtn = within(dialog).getByRole('button', {
      name: 'Keep Draft',
    });
    const confirmBtn = within(dialog).getByRole('button', {
      name: 'Publish Drive',
    });

    // Safe non-destructive initial focus
    expect(cancelBtn).toHaveFocus();

    // Tab wraps from last focusable (Confirm) -> first (Close X)
    confirmBtn.focus();
    fireEvent.keyDown(window, { key: 'Tab' });
    expect(closeBtn).toHaveFocus();

    // Shift+Tab wraps from first (Close X) -> last (Confirm)
    fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
    expect(confirmBtn).toHaveFocus();

    // Escape closes dialog, cleans up background inert & overflow, and restores focus to trigger
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
    expect(container).not.toHaveAttribute('inert');
    expect(container).not.toHaveAttribute('aria-hidden');
    expect(triggerBtn).toHaveFocus();
  });

  it('supports backdrop dismissal, destructive tone, confirmDisabled, and loading duplicate-submit guards', () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();

    const { rerender } = render(
      <ConfirmationModal
        isOpen
        tone="danger"
        title="Deactivate Synthetic Account"
        description="This action pauses portal access."
        confirmLabel="Deactivate"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />,
    );

    const confirmBtn = screen.getByRole('button', { name: 'Deactivate' });
    expect(confirmBtn).toHaveClass('bg-[#B91C1C]');

    fireEvent.click(screen.getByTestId('confirmation-modal-backdrop'));
    expect(onCancel).toHaveBeenCalledTimes(1);

    // Loading state blocks Escape, backdrop dismissal, Cancel, Close, and duplicate Confirm clicks
    rerender(
      <ConfirmationModal
        isOpen
        tone="danger"
        isLoading
        title="Deactivate Synthetic Account"
        description="This action pauses portal access."
        confirmLabel="Deactivating..."
        onConfirm={onConfirm}
        onCancel={onCancel}
      />,
    );

    const loadingConfirmBtn = screen.getByRole('button', {
      name: 'Deactivating...',
    });
    expect(loadingConfirmBtn).toBeDisabled();
    expect(loadingConfirmBtn).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled();
    expect(
      screen.getByRole('button', { name: 'Close confirmation dialog' }),
    ).toBeDisabled();

    fireEvent.click(loadingConfirmBtn);
    fireEvent.keyDown(window, { key: 'Escape' });
    fireEvent.click(screen.getByTestId('confirmation-modal-backdrop'));
    expect(onConfirm).not.toHaveBeenCalled();
    expect(onCancel).toHaveBeenCalledTimes(1);

    // confirmDisabled blocks submission cleanly
    rerender(
      <ConfirmationModal
        isOpen
        confirmDisabled
        title="Confirm Override"
        description="A reason is required."
        confirmLabel="Save Override"
        onConfirm={onConfirm}
        onCancel={onCancel}
      >
        <div>Reason field content</div>
      </ConfirmationModal>,
    );

    expect(screen.getByText('Reason field content')).toBeInTheDocument();
    const disabledConfirmBtn = screen.getByRole('button', {
      name: 'Save Override',
    });
    expect(disabledConfirmBtn).toBeDisabled();
    fireEvent.click(disabledConfirmBtn);
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('places long descriptions inside a scrollable body while keeping header and action buttons pinned', () => {
    const onCancel = vi.fn();
    const longDescription =
      'Synthetic policy verification checklist item. '.repeat(25);

    render(
      <ConfirmationModal
        isOpen
        title="Review Long Confirmation"
        description={longDescription}
        confirmLabel="Proceed"
        cancelLabel="Back"
        onCancel={onCancel}
        onConfirm={vi.fn()}
      />,
    );

    const dialog = screen.getByRole('dialog', {
      name: 'Review Long Confirmation',
    });
    const heading = within(dialog).getByRole('heading', {
      name: 'Review Long Confirmation',
    });
    const closeBtn = within(dialog).getByRole('button', {
      name: 'Close confirmation dialog',
    });
    const cancelBtn = within(dialog).getByRole('button', { name: 'Back' });
    const confirmBtn = within(dialog).getByRole('button', { name: 'Proceed' });
    const descriptionEl = within(dialog).getByText((content) =>
      content.startsWith('Synthetic policy verification checklist item.'),
    );

    const scrollBody = descriptionEl.parentElement as HTMLElement;
    expect(scrollBody).toHaveClass('min-h-0', 'flex-1', 'overflow-y-auto');
    expect(scrollBody).not.toContainElement(heading);
    expect(scrollBody).not.toContainElement(closeBtn);
    expect(scrollBody).not.toContainElement(cancelBtn);
    expect(scrollBody).not.toContainElement(confirmBtn);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});
