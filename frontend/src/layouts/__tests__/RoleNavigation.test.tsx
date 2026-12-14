import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App, { SignedOutWorkspace } from '../../App';
import {
  ROLE_NAVIGATION,
  SidebarNav,
  getRoleNavigation,
  resolveActiveNavItem,
} from '../index';
import type { UserRole } from '../../types/navigation';

const EXPECTED_ROLE_MENUS: Record<
  UserRole,
  { expected: string[]; excluded: string[] }
> = {
  student: {
    expected: [
      'Dashboard',
      'My Profile (Locked)',
      'Eligible Opportunities',
      'All Drives',
      'My Applications',
      'Notifications',
    ],
    excluded: [
      'Verification Queue',
      'Companies',
      'User Accounts',
      'Audit Logs',
    ],
  },
  tnp_coordinator: {
    expected: [
      'Dashboard',
      'Companies',
      'Recruitment Drives',
      'Applicants & Excel',
      'Announcements',
      'Operational Reports',
      'Notifications',
    ],
    excluded: [
      'Verification Queue',
      'Student Corrections',
      'Reviews & Overrides',
      'User Accounts',
    ],
  },
  senior_coordinator: {
    expected: [
      'Dashboard',
      'Verification Queue',
      'Student Corrections',
      'Companies',
      'Recruitment Drives',
      'Applicants & Results',
      'Notifications',
    ],
    excluded: [
      'Reviews & Overrides',
      'User Accounts',
      'Roles & Permissions',
    ],
  },
  faculty_coordinator: {
    expected: [
      'Dashboard',
      'Reviews & Overrides',
      'Drive & Co. Approvals',
      'Analytics & Reports',
      'Audit Summary',
      'Notifications',
    ],
    excluded: [
      'User Accounts',
      'Roles & Permissions',
      'System Settings',
      'Student Corrections',
    ],
  },
  recruiter: {
    expected: [
      'Dashboard',
      'Company Profile',
      'Propose Drive',
      'Shared Applicants',
      'Submit Results',
    ],
    excluded: [
      'Verification Queue',
      'User Accounts',
      'Audit Logs',
      'All Drives',
    ],
  },
  super_admin: {
    expected: [
      'Dashboard',
      'User Accounts',
      'Roles & Permissions',
      'System Settings',
      'Audit Logs',
    ],
    excluded: [
      'Verification Queue',
      'Companies',
      'Eligible Opportunities',
      'Recruitment Drives',
    ],
  },
};

describe('Stage 1 Task 1.4 Role-Aware Navigation and Sidebar', () => {
  it.each(Object.keys(EXPECTED_ROLE_MENUS) as UserRole[])(
    'renders exact sidebar items and excludes restricted destinations for role: %s',
    (role) => {
      const { expected, excluded } = EXPECTED_ROLE_MENUS[role];
      render(<App initialPreviewRole={role} />);

      const primaryNav = screen.getByRole('navigation', {
        name: 'Primary navigation',
      });

      for (const label of expected) {
        expect(
          within(primaryNav).getByRole('button', { name: label }),
        ).toBeInTheDocument();
      }

      for (const forbidden of excluded) {
        expect(
          within(primaryNav).queryByRole('button', { name: forbidden }),
        ).not.toBeInTheDocument();
      }

      // Never expose internal development question IDs in UI
      expect(screen.queryByText(/\bQ\d{2}\b/)).not.toBeInTheDocument();
    },
  );

  it('switches roles via the dev-only preview selector, resets active item to Dashboard, and shows plain-English optional portal notice', () => {
    render(<App />);

    const devPreviewToggle = screen.getByRole('button', {
      name: 'Dev Preview',
    });
    expect(devPreviewToggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(devPreviewToggle);

    expect(
      screen.getByText('Development Preview — Not Authentication'),
    ).toBeInTheDocument();
    const roleSelect = screen.getByLabelText(
      'Preview workspace role (development only)',
    );

    // Select a non-default Student nav item first
    const primaryNav = screen.getByRole('navigation', {
      name: 'Primary navigation',
    });
    const eligibleBtn = within(primaryNav).getByRole('button', {
      name: 'Eligible Opportunities',
    });
    fireEvent.click(eligibleBtn);
    expect(eligibleBtn).toHaveAttribute('aria-current', 'page');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Eligible Opportunities' }),
    ).toBeInTheDocument();

    // Switch to Senior T&P Coordinator -> resets unavailable Student destination to Dashboard and auto-closes panel
    fireEvent.change(roleSelect, { target: { value: 'senior_coordinator' } });
    expect(
      screen.queryByText('Development Preview — Not Authentication'),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dev Preview' })).toHaveFocus();
    expect(screen.getAllByText('Ananya Nair').length).toBeGreaterThan(0);
    expect(
      within(primaryNav).getByRole('button', { name: 'Dashboard' }),
    ).toHaveAttribute('aria-current', 'page');
    expect(
      screen.queryByRole('heading', {
        level: 1,
        name: 'Eligible Opportunities',
      }),
    ).not.toBeInTheDocument();
    expect(
      within(primaryNav).getByRole('button', { name: 'Verification Queue' }),
    ).toBeInTheDocument();

    // Re-open panel and switch to optional Recruiter / HR -> auto-closes again and displays plain-English pending notice
    fireEvent.click(screen.getByRole('button', { name: 'Dev Preview' }));
    fireEvent.change(
      screen.getByLabelText('Preview workspace role (development only)'),
      { target: { value: 'recruiter' } },
    );
    expect(
      screen.queryByText('Development Preview — Not Authentication'),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dev Preview' })).toHaveFocus();
    expect(
      screen.getByText(/Optional Portal Preview — Institutional Approval Required/i),
    ).toBeInTheDocument();
    expect(screen.getByText('Pending Approval')).toBeInTheDocument();
    expect(screen.queryByText(/\bQ\d{2}\b/)).not.toBeInTheDocument();

    // Re-open panel and press Escape -> collapses and restores focus to its toggle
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

  it('closes the mobile navigation drawer when a sidebar destination is selected and traps keyboard focus across SidebarNav items', () => {
    render(<App />);

    const openBtn = screen.getByRole('button', { name: 'Open navigation menu' });
    fireEvent.click(openBtn);

    const dialog = screen.getByRole('dialog', { name: 'Navigation drawer' });
    const closeBtn = within(dialog).getByRole('button', {
      name: 'Close navigation menu',
    });
    const lastMobileBtn = within(dialog).getByRole('button', {
      name: 'Notifications',
    });

    expect(closeBtn).toHaveFocus();
    fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
    expect(lastMobileBtn).toHaveFocus();
    fireEvent.keyDown(window, { key: 'Tab' });
    expect(closeBtn).toHaveFocus();

    const mobileAppsBtn = within(dialog).getByRole('button', {
      name: 'My Applications',
    });
    fireEvent.click(mobileAppsBtn);

    expect(
      screen.queryByRole('dialog', { name: 'Navigation drawer' }),
    ).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
    expect(openBtn).toHaveFocus();
    expect(
      screen.getByRole('heading', { level: 1, name: 'My Applications' }),
    ).toBeInTheDocument();
  });

  it('fails closed on unknown roles and keeps production signed-out workspace free of role switcher or synthetic personas', () => {
    expect(getRoleNavigation('unknown_role')).toBeNull();
    expect(getRoleNavigation(undefined)).toBeNull();

    const fallbackItem = resolveActiveNavItem(
      ROLE_NAVIGATION.student,
      'verification-queue',
    );
    expect(fallbackItem?.id).toBe('dashboard');

    const onSelect = vi.fn();
    render(
      <SidebarNav
        items={[]}
        activeItemId={null}
        onSelectItem={onSelect}
        emptyMessage="No navigation permissions assigned."
      />,
    );
    expect(screen.getByRole('status')).toHaveTextContent(
      'No navigation permissions assigned.',
    );

    const { unmount } = render(<App initialPreviewRole="unassigned_role" />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Workspace Access Pending',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('Authentication Not Yet Active')).toBeInTheDocument();
    unmount();

    render(<SignedOutWorkspace />);
    expect(
      screen.queryByLabelText('Preview workspace role (development only)'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Dev Role Preview (Not Auth)'),
    ).not.toBeInTheDocument();
    for (const syntheticName of [
      'Riya Sharma',
      'Arjun Verma',
      'Ananya Nair',
      'Dr. Kavita Rao',
      'Siddharth Menon',
      'Vikram Malhotra',
    ]) {
      expect(screen.queryByText(syntheticName)).not.toBeInTheDocument();
    }
    expect(screen.getAllByText('Guest User').length).toBeGreaterThan(0);
  });
});
