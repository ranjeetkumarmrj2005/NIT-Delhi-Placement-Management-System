import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppLayout } from '../index';
import App from '../../App';

describe('Stage 1 Task 1.3 AppLayout Shell', () => {
  it('renders header, sidebar container, main content slot, disabled notification bell, and neutral footer', () => {
    render(
      <AppLayout
        roleLabel="Student Workspace"
        sidebar={<a href="#drives">Placement Drives</a>}
      >
        <div>Workspace Body Content</div>
      </AppLayout>,
    );

    expect(screen.getByText('Student Workspace')).toBeInTheDocument();
    expect(screen.getByText('Placement Drives')).toBeInTheDocument();
    expect(screen.getByText('Workspace Body Content')).toBeInTheDocument();

    const bellButton = screen.getByRole('button', {
      name: 'Notifications (coming soon)',
    });
    expect(bellButton).toBeDisabled();
    expect(bellButton).toHaveAttribute('aria-disabled', 'true');

    expect(
      screen.getByText(/not an official institutional deployment/i),
    ).toBeInTheDocument();
  });

  it('traps Tab and Shift+Tab inside the open drawer, restricts background interaction, and restores focus on close', () => {
    render(
      <AppLayout
        sidebar={
          <div className="space-y-1">
            <a href="#overview">Overview Link</a>
            <a href="#drives">Drives Link</a>
          </div>
        }
      >
        <button type="button">Main Page Button</button>
      </AppLayout>,
    );

    const openBtn = screen.getByRole('button', { name: 'Open navigation menu' });
    expect(openBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(openBtn);
    const dialog = screen.getByRole('dialog', { name: 'Navigation drawer' });
    const closeBtn = within(dialog).getByRole('button', {
      name: 'Close navigation menu',
    });
    const lastLink = within(dialog).getByRole('link', { name: 'Drives Link' });

    expect(openBtn).toHaveAttribute('aria-expanded', 'true');
    expect(closeBtn).toHaveFocus();
    expect(document.body.style.overflow).toBe('hidden');
    expect(
      screen.queryByRole('button', { name: 'Main Page Button' }),
    ).not.toBeInTheDocument();

    // Shift+Tab on first focusable wraps to last focusable inside drawer
    fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
    expect(lastLink).toHaveFocus();

    // Tab on last focusable wraps back to first focusable inside drawer
    fireEvent.keyDown(window, { key: 'Tab' });
    expect(closeBtn).toHaveFocus();

    // Escape closes drawer, restores scroll, and returns focus to trigger button
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(
      screen.queryByRole('dialog', { name: 'Navigation drawer' }),
    ).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
    expect(openBtn).toHaveFocus();
    expect(
      screen.getByRole('button', { name: 'Main Page Button' }),
    ).toBeInTheDocument();

    // Backdrop click also closes drawer cleanly
    fireEvent.click(openBtn);
    fireEvent.click(screen.getByTestId('drawer-backdrop'));
    expect(
      screen.queryByRole('dialog', { name: 'Navigation drawer' }),
    ).not.toBeInTheDocument();
    expect(openBtn).toHaveFocus();
  });

  it('renders App using AppLayout separately from the developer showcase without internal question IDs', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Dashboard' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Design System & Component Foundation'),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/\bQ\d{2}\b/)).not.toBeInTheDocument();
  });
});
