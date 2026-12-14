import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppLayout } from '../index';
import App from '../../App';

describe('Stage 1 Task 1.3 AppLayout Shell', () => {
  it('renders 64px header, user initials chip, compact sidebar footer, disabled notification bell, and neutral footer', () => {
    const { container } = render(
      <AppLayout
        roleLabel="Student"
        userName="Riya Sharma"
        sidebar={<a href="#drives">Placement Drives</a>}
      >
        <div>Workspace Body Content</div>
      </AppLayout>,
    );

    expect(container.querySelector('.bg-\\[\\#F8FAFC\\]')).not.toBeNull();
    const banner = screen.getByRole('banner');
    expect(banner).toHaveClass('h-16');
    expect(within(banner).getByText('RS')).toBeInTheDocument();
    expect(within(banner).getByText('Riya Sharma')).toBeInTheDocument();

    expect(screen.getByText('Student')).toBeInTheDocument();
    expect(screen.queryByText('Workspace View')).not.toBeInTheDocument();
    expect(screen.queryByText('Signed in as')).not.toBeInTheDocument();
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
      screen.getByRole('heading', { level: 1, name: 'Welcome, Riya Sharma' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Design System & Component Foundation'),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/\bQ\d{2}\b/)).not.toBeInTheDocument();
  });

  it('closes the open mobile drawer and clears inert, scroll lock, and key listeners when resizing to desktop (>= 1024px)', () => {
    const originalMatchMedia = window.matchMedia;
    let matchesDesktop = false;
    const listeners = new Set<(event: MediaQueryListEvent) => void>();

    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: (query: string) => ({
        get matches() {
          return query === '(min-width: 1024px)' ? matchesDesktop : false;
        },
        media: query,
        onchange: null,
        addEventListener: (
          eventName: string,
          handler: (event: MediaQueryListEvent) => void,
        ) => {
          if (eventName === 'change') {
            listeners.add(handler);
          }
        },
        removeEventListener: (
          eventName: string,
          handler: (event: MediaQueryListEvent) => void,
        ) => {
          if (eventName === 'change') {
            listeners.delete(handler);
          }
        },
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => true,
      }),
    });

    try {
      const { container } = render(
        <AppLayout
          sidebar={
            <div className="space-y-1">
              <a href="#overview">Overview Link</a>
            </div>
          }
        >
          <button type="button">Main Page Button</button>
        </AppLayout>,
      );

      const openBtn = screen.getByRole('button', {
        name: 'Open navigation menu',
      });
      fireEvent.click(openBtn);

      expect(
        screen.getByRole('dialog', { name: 'Navigation drawer' }),
      ).toBeInTheDocument();
      expect(document.body.style.overflow).toBe('hidden');
      expect(
        screen.queryByRole('button', { name: 'Main Page Button' }),
      ).not.toBeInTheDocument();

      // Simulate viewport resize from mobile (< 1024px) to desktop (>= 1024px)
      act(() => {
        matchesDesktop = true;
        for (const listener of listeners) {
          listener({
            matches: true,
            media: '(min-width: 1024px)',
          } as MediaQueryListEvent);
        }
      });

      expect(
        screen.queryByRole('dialog', { name: 'Navigation drawer' }),
      ).not.toBeInTheDocument();
      expect(openBtn).toHaveAttribute('aria-expanded', 'false');
      expect(document.body.style.overflow).toBe('');

      const mainButton = screen.getByRole('button', {
        name: 'Main Page Button',
      });
      expect(mainButton).toBeInTheDocument();

      // Desktop sidebar and right workspace must no longer carry inert or aria-hidden
      expect(container.querySelector('[inert]')).toBeNull();
      expect(container.querySelector('aside[aria-hidden="true"]')).toBeNull();

      // Desktop resize close must not focus the hidden mobile menu button
      expect(openBtn).not.toHaveFocus();

      // Escape listener was cleaned up and does not re-target mobile button
      fireEvent.keyDown(window, { key: 'Escape' });
      expect(openBtn).not.toHaveFocus();
    } finally {
      Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        writable: true,
        value: originalMatchMedia,
      });
    }
  });
});
