import { useEffect, useRef, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { RolePreviewSwitcher } from '../layouts';
import type { AuthScreenView } from '../types/authRegistration';
import type { UserRole } from '../types/navigation';

export type DevPreviewScreen = 'workspace' | AuthScreenView;

export interface DevPreviewPanelProps {
  screen: DevPreviewScreen;
  onChangeScreen: (next: DevPreviewScreen) => void;
  selectedRole: UserRole;
  onChangeRole: (nextRole: UserRole) => void;
  defaultOpen?: boolean;
}

/**
 * Compact, collapsible development-only preview controller anchored bottom-right.
 * Excluded from production builds via DevPreviewHost / Vite resolveId boundary.
 */
export function DevPreviewPanel({
  screen,
  onChangeScreen,
  selectedRole,
  onChangeRole,
  defaultOpen = false,
}: DevPreviewPanelProps) {
  const [open, setOpen] = useState(defaultOpen);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(defaultOpen);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      closeRef.current?.focus();
      function handleKeyDown(event: KeyboardEvent) {
        if (event.key === 'Escape') {
          setOpen(false);
        }
      }
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [open]);

  if (!open) {
    return (
      <div className="fixed right-3 bottom-3 z-30 sm:right-5 sm:bottom-5">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => {
            setOpen(true);
          }}
          aria-expanded="false"
          aria-controls="dev-preview-panel"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-[#334155] bg-[#0F172A] px-3.5 text-xs font-medium whitespace-nowrap text-white shadow-lg transition-colors duration-150 hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <SlidersHorizontal className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
          <span>Dev Preview</span>
        </button>
      </div>
    );
  }

  return (
    <section
      id="dev-preview-panel"
      aria-label="Development Preview — Not Authentication"
      className="fixed inset-x-3 bottom-3 z-30 mx-auto max-h-[75vh] max-w-sm overflow-y-auto rounded-xl border border-[#CBD5E1] bg-white p-3.5 shadow-xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:mx-0 sm:w-80 sm:max-w-none sm:p-4"
    >
      <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] pb-3">
        <div>
          <p className="text-xs font-semibold text-[#92400E]">
            Development Preview — Not Authentication
          </p>
          <p className="mt-0.5 text-[11px] leading-4 text-[#64748B]">
            UI preview only; real sign-in and permissions run on the server.
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close development preview panel"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3 space-y-3">
        <div className="space-y-1.5">
          <label
            htmlFor="dev-screen-preview-select"
            className="block text-xs font-medium text-[#475569]"
          >
            Preview screen (development only)
          </label>
          <select
            id="dev-screen-preview-select"
            aria-label="Preview screen (development only)"
            value={screen}
            onChange={(event) => {
              onChangeScreen(event.target.value as DevPreviewScreen);
              setOpen(false);
            }}
            className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <option value="workspace">Role Workspace</option>
            <option value="login">Sign In Page</option>
            <option value="student-registration">Student Registration</option>
            <option value="recruiter-registration">Recruiter Request</option>
          </select>
        </div>

        {screen === 'workspace' && (
          <RolePreviewSwitcher
            selectedRole={selectedRole}
            onChangeRole={(nextRole) => {
              onChangeRole(nextRole);
              setOpen(false);
            }}
            fullWidth
          />
        )}
      </div>
    </section>
  );
}
