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
  /** Optional workspace canvas class (defaults to approved #F8FAFC light theme). */
  canvasClassName?: string;
  /** Main page content rendered inside the light SaaS workspace container. */
  children: ReactNode;
}

function getInitials(label: string, fallback = 'PM'): string {
  const words = label
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0 && !word.endsWith('.') && word !== '&');

  if (words.length >= 2) {
    return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
  }
  if (words.length === 1 && words[0].length >= 2) {
    return words[0].slice(0, 2).toUpperCase();
  }
  if (words.length === 1) {
    return words[0][0].toUpperCase();
  }
  return fallback;
}

const DESKTOP_BREAKPOINT_QUERY = '(min-width: 1024px)';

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
  canvasClassName = 'bg-[#F8FAFC]',
  children,
}: AppLayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const wasDrawerOpen = useRef(false);
  const closedByBreakpointRef = useRef(false);

  useEffect(() => {
    if (drawerOpen) {
      const mediaQuery =
        typeof window !== 'undefined' && typeof window.matchMedia === 'function'
          ? window.matchMedia(DESKTOP_BREAKPOINT_QUERY)
          : null;

      closedByBreakpointRef.current = false;
      wasDrawerOpen.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();

      function closeIfDesktopBreakpoint() {
        if (mediaQuery?.matches) {
          closedByBreakpointRef.current = true;
          setDrawerOpen(false);
        }
      }

      function handleBreakpointChange(event: MediaQueryListEvent) {
        if (event.matches) {
          closedByBreakpointRef.current = true;
          setDrawerOpen(false);
        }
      }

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
      window.addEventListener('resize', closeIfDesktopBreakpoint);
      if (mediaQuery) {
        if (typeof mediaQuery.addEventListener === 'function') {
          mediaQuery.addEventListener('change', handleBreakpointChange);
        } else {
          mediaQuery.addListener(handleBreakpointChange);
        }
      }

      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('resize', closeIfDesktopBreakpoint);
        if (mediaQuery) {
          if (typeof mediaQuery.removeEventListener === 'function') {
            mediaQuery.removeEventListener('change', handleBreakpointChange);
          } else {
            mediaQuery.removeListener(handleBreakpointChange);
          }
        }
        document.body.style.overflow = previousOverflow;
      };
    }

    if (wasDrawerOpen.current) {
      const closedByBreakpoint = closedByBreakpointRef.current;
      wasDrawerOpen.current = false;
      closedByBreakpointRef.current = false;
      if (!closedByBreakpoint) {
        menuButtonRef.current?.focus();
      }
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
        {/* Brand Header (64px matching desktop topbar hairline) */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#1E293B] px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1E3A8A] text-white">
              <Shield className="h-[18px] w-[18px]" aria-hidden="true" />
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-white">
              {portalName}
            </span>
          </div>

          {isMobileDrawer && (
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#CBD5E1] transition-colors duration-150 hover:bg-[#1E293B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Navigation Slot */}
        <nav
          aria-label={isMobileDrawer ? 'Mobile navigation' : 'Primary navigation'}
          className="flex-1 overflow-y-auto px-3.5 py-5"
        >
          {resolvedSidebar ?? (
            <div className="space-y-1.5">
              <p className="px-3.5 pb-1 text-xs font-semibold tracking-wider text-[#94A3B8] uppercase">
                Menu
              </p>
              <div className="rounded-lg bg-[#1E3A8A] px-3.5 py-2.5 text-sm font-medium text-white">
                Overview
              </div>
              <p className="px-3.5 pt-2 text-[13px] leading-5 text-[#94A3B8]">
                Role-specific navigation links will appear here.
              </p>
            </div>
          )}
        </nav>

        {/* Compact Sidebar Footer (Role Label Only) */}
        <div className="border-t border-[#1E293B] px-4 py-3.5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1E293B] text-xs font-semibold text-white"
            >
              {getInitials(roleLabel, 'WS')}
            </span>
            <p className="truncate text-sm font-medium text-white">
              {roleLabel}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex min-h-screen text-[#0F172A] ${canvasClassName}`}>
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
        {/* Top Header Bar (Approved 64px Baseline Aligned to Content Rails) */}
        <header className="sticky top-0 z-30 h-16 shrink-0 border-b border-[#E2E8F0] bg-white">
          <div className="mx-auto flex h-full w-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                aria-controls="mobile-navigation-drawer"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] transition-colors duration-150 hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>

              <span className="truncate text-sm font-semibold text-[#0F172A] sm:text-[15px] lg:hidden">
                {portalName}
              </span>

              <span className="hidden items-center rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-1 text-[13px] font-medium text-[#475569] sm:inline-flex">
                {seasonLabel}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              {headerActions}
              <button
                type="button"
                disabled
                aria-disabled="true"
                aria-label="Notifications (coming soon)"
                title="Notifications will be enabled in a future step"
                className="inline-flex h-10 w-10 shrink-0 cursor-not-allowed items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] opacity-60"
              >
                <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
              <div className="flex h-10 items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 sm:px-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-[11px] font-semibold text-white"
                >
                  {getInitials(userName, 'GU')}
                </span>
                <span className="hidden text-[13px] font-medium text-[#0F172A] sm:inline">
                  {userName}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Scrollable Content Area */}
        <main className="flex-1">
          <div className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-8 lg:py-8">
            {children}
          </div>
        </main>

        {/* Neutral Footer */}
        <footer className="border-t border-[#E2E8F0] bg-white px-4 py-4 sm:px-8">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-1 text-[13px] text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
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
