import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Bell, Menu, Shield, X } from 'lucide-react';

export interface AppLayoutProps {
  /** Portal display name shown in the top bar and sidebar brand header. */
  portalName?: string;
  /** Plain-English placement season label shown in the top bar. */
  seasonLabel?: string;
  /** Role or workspace label displayed above sidebar navigation. */
  roleLabel?: string;
  /** Signed-in user display name (placeholder defaults to Guest User). */
  userName?: string;
  /** Custom sidebar navigation content or render callback receiving drawer controls. */
  sidebar?:
    | ReactNode
    | ((context: { closeDrawer: () => void; isMobileDrawer: boolean }) => ReactNode);
  /** Optional custom actions placed in the right side of the top header. */
  headerActions?: ReactNode;
  /** Main page content rendered inside the light SaaS workspace container. */
  children: ReactNode;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Reusable SaaS application shell with deep navy sidebar, light header, responsive focus-trapped drawer, and neutral footer.
 */
export function AppLayout({
  portalName = 'Placement Management Portal',
  seasonLabel = 'Season 2026–27',
  roleLabel = 'Portal Workspace',
  userName = 'Guest User',
  sidebar,
  headerActions,
  children,
}: AppLayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const wasDrawerOpen = useRef(false);

  useEffect(() => {
    if (drawerOpen) {
      wasDrawerOpen.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();

      function handleKeyDown(event: KeyboardEvent) {
        if (event.key === 'Escape') {
          setDrawerOpen(false);
          return;
        }

        if (event.key !== 'Tab' || !drawerRef.current) {
          return;
        }

        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => !el.hasAttribute('disabled'));

        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;
        const insideDrawer = active ? drawerRef.current.contains(active) : false;

        if (event.shiftKey) {
          if (!insideDrawer || active === first) {
            event.preventDefault();
            last.focus();
          }
        } else if (!insideDrawer || active === last) {
          event.preventDefault();
          first.focus();
        }
      }

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = previousOverflow;
      };
    }

    if (wasDrawerOpen.current) {
      wasDrawerOpen.current = false;
      menuButtonRef.current?.focus();
    }
  }, [drawerOpen]);

  function renderSidebarContent(isMobileDrawer: boolean) {
    const closeDrawer = isMobileDrawer ? () => setDrawerOpen(false) : () => {};
    const resolvedSidebar =
      typeof sidebar === 'function'
        ? sidebar({ closeDrawer, isMobileDrawer })
        : sidebar;

    return (
      <div className="flex h-full flex-col bg-[#0F172A] text-[#CBD5E1]">
        {/* Brand Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#1E293B] px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E3A8A] text-white">
              <Shield className="h-4 w-4" aria-hidden="true" />
            </div>
            <span className="text-sm font-semibold tracking-tight text-white">
              {portalName}
            </span>
          </div>

          {isMobileDrawer && (
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#CBD5E1] transition-colors duration-150 hover:bg-[#1E293B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Role / Context Indicator */}
        <div className="border-b border-[#1E293B] px-5 py-3.5">
          <p className="text-[11px] font-semibold tracking-wider text-[#94A3B8] uppercase">
            Workspace View
          </p>
          <p className="mt-1 text-sm font-medium text-white">{roleLabel}</p>
        </div>

        {/* Navigation Slot */}
        <nav
          aria-label={isMobileDrawer ? 'Mobile navigation' : 'Primary navigation'}
          className="flex-1 overflow-y-auto px-3 py-4"
        >
          {resolvedSidebar ?? (
            <div className="space-y-1">
              <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-[#94A3B8] uppercase">
                Menu
              </p>
              <div className="rounded-lg bg-[#1E3A8A] px-3 py-2 text-sm font-medium text-white">
                Overview
              </div>
              <p className="px-3 pt-2 text-xs leading-5 text-[#94A3B8]">
                Role-specific navigation links will appear here.
              </p>
            </div>
          )}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-[#1E293B] px-5 py-3.5">
          <p className="text-[11px] font-medium text-[#94A3B8]">Signed in as</p>
          <p className="truncate text-sm font-medium text-white">{userName}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Desktop Fixed Navy Sidebar (>= 1024px) */}
      <aside
        aria-hidden={drawerOpen || undefined}
        inert={drawerOpen}
        className="hidden w-64 shrink-0 border-r border-[#1E293B] lg:block"
      >
        <div className="sticky top-0 h-screen">{renderSidebarContent(false)}</div>
      </aside>

      {/* Mobile & Tablet Slide-Over Drawer (< 1024px) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation drawer"
        >
          <div
            data-testid="drawer-backdrop"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-[#0F172A]/50 transition-opacity"
          />
          <aside
            ref={drawerRef}
            id="mobile-navigation-drawer"
            className="relative z-50 w-72 max-w-[85vw] shadow-xl"
          >
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Right Workspace Column */}
      <div
        aria-hidden={drawerOpen || undefined}
        inert={drawerOpen}
        className="flex min-w-0 flex-1 flex-col"
      >
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] transition-colors duration-150 hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="truncate text-sm font-semibold text-[#0F172A] lg:hidden">
              {portalName}
            </span>

            <span className="hidden items-center rounded-full border border-[#CBD5E1] bg-[#F1F5F9] px-3 py-1 text-xs font-medium text-[#475569] sm:inline-flex">
              {seasonLabel}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {headerActions}
            <button
              type="button"
              disabled
              aria-disabled="true"
              aria-label="Notifications (coming soon)"
              title="Notifications will be enabled in a future step"
              className="inline-flex h-9 w-9 shrink-0 cursor-not-allowed items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] opacity-60"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="hidden items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 sm:flex">
              <span className="text-xs font-medium text-[#0F172A]">
                {userName}
              </span>
            </div>
          </div>
        </header>

        {/* Main Scrollable Content Area */}
        <main className="flex-1">
          <div className="mx-auto w-full max-w-[1360px] px-4 py-6 sm:px-6 lg:py-8">
            {children}
          </div>
        </main>

        {/* Neutral Footer */}
        <footer className="border-t border-[#E2E8F0] bg-white px-4 py-4 sm:px-6">
          <div className="mx-auto flex max-w-[1360px] flex-col gap-1 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
            <span>{portalName}</span>
            <span>
              Independent software development prototype — not an official
              institutional deployment.
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
