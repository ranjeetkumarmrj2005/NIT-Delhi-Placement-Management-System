import type { ReactNode } from 'react';
import { Shield } from 'lucide-react';

export interface AuthLayoutProps {
  /** Portal display name shown in the top brand header. */
  portalName?: string;
  /** Optional navigation/back action shown in the top header. */
  headerAction?: ReactNode;
  /** Width constraint tailored for compact login vs. multi-step registration forms. */
  maxWidth?: 'sm' | 'lg';
  /** Main auth or registration card content. */
  children: ReactNode;
}

/**
 * Centered SaaS authentication & registration shell matching the approved light canvas and navy accents.
 */
export function AuthLayout({
  portalName = 'Placement Management Portal',
  headerAction,
  maxWidth = 'sm',
  children,
}: AuthLayoutProps) {
  const containerWidth = maxWidth === 'lg' ? 'max-w-3xl' : 'max-w-md';

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <header className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-white">
              <Shield className="h-[18px] w-[18px]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold tracking-tight text-[#0F172A]">
                {portalName}
              </p>
              <p className="hidden truncate text-[13px] text-[#64748B] sm:block">
                Independent Prototype — Neutral Branding Only
              </p>
            </div>
          </div>

          {headerAction && <div className="shrink-0">{headerAction}</div>}
        </div>
      </header>

      <main className="flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <div className={`mx-auto w-full ${containerWidth}`}>{children}</div>
      </main>

      <footer className="border-t border-[#E2E8F0] bg-white px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 text-[13px] text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
          <span>{portalName}</span>
          <span>
            Independent software development prototype — not an official
            institutional deployment.
          </span>
        </div>
      </footer>
    </div>
  );
}
