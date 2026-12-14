import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DevPreviewPanel } from '../DevPreviewPanel';

describe('Stage 1 Task 1.6 DevPreviewPanel Corrective Pass', () => {
  it('renders collapsed by default with accessible viewport-edge trigger spacing', () => {
    render(
      <DevPreviewPanel
        screen="workspace"
        onChangeScreen={vi.fn()}
        selectedRole="student"
        onChangeRole={vi.fn()}
      />,
    );

    const toggleBtn = screen.getByRole('button', { name: 'Dev Preview' });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
    expect(toggleBtn.parentElement).toHaveClass(
      'right-3',
      'bottom-3',
      'sm:right-5',
      'sm:bottom-5',
    );
    expect(
      screen.queryByText('Development Preview — Not Authentication'),
    ).not.toBeInTheDocument();
  });

  it('opens on click, focuses close button, and auto-closes with focus return on role selection', () => {
    const onChangeRole = vi.fn();

    render(
      <DevPreviewPanel
        screen="workspace"
        onChangeScreen={vi.fn()}
        selectedRole="student"
        onChangeRole={onChangeRole}
      />,
    );

    const toggleBtn = screen.getByRole('button', { name: 'Dev Preview' });
    fireEvent.click(toggleBtn);

    const panel = screen.getByRole('region', {
      name: 'Development Preview — Not Authentication',
    });
    expect(panel).toHaveClass(
      'inset-x-3',
      'bottom-3',
      'max-h-[75vh]',
      'sm:right-5',
      'sm:bottom-5',
      'sm:w-80',
    );
    expect(
      screen.getByRole('button', { name: 'Close development preview panel' }),
    ).toHaveFocus();

    fireEvent.change(
      screen.getByLabelText('Preview workspace role (development only)'),
      { target: { value: 'senior_coordinator' } },
    );

    expect(onChangeRole).toHaveBeenCalledWith('senior_coordinator');
    expect(
      screen.queryByText('Development Preview — Not Authentication'),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dev Preview' })).toHaveFocus();
  });

  it('auto-closes and restores focus to trigger when selecting a preview screen', () => {
    const onChangeScreen = vi.fn();

    render(
      <DevPreviewPanel
        screen="workspace"
        onChangeScreen={onChangeScreen}
        selectedRole="student"
        onChangeRole={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Dev Preview' }));
    fireEvent.change(screen.getByLabelText('Preview screen (development only)'), {
      target: { value: 'login' },
    });

    expect(onChangeScreen).toHaveBeenCalledWith('login');
    expect(
      screen.queryByText('Development Preview — Not Authentication'),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dev Preview' })).toHaveFocus();
  });

  it('dismisses on Escape key and restores keyboard focus to the trigger button', () => {
    render(
      <DevPreviewPanel
        screen="login"
        onChangeScreen={vi.fn()}
        selectedRole="student"
        onChangeRole={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Dev Preview' }));
    expect(
      screen.getByText('Development Preview — Not Authentication'),
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(
      screen.queryByText('Development Preview — Not Authentication'),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dev Preview' })).toHaveFocus();
  });
});
