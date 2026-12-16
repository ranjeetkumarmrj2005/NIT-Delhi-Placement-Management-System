import {
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, Info, ShieldAlert, X } from 'lucide-react';
import { Button } from './Button';

export type ConfirmationModalTone = 'default' | 'warning' | 'danger';

export interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: ConfirmationModalTone;
  maxWidth?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  confirmDisabled?: boolean;
  closeOnBackdropClick?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  /** Optional structured details or reason input rendered inside the dialog body. */
  children?: ReactNode;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

const TONE_META: Record<
  ConfirmationModalTone,
  {
    iconBg: string;
    confirmVariant: 'primary' | 'danger';
    Icon: typeof Info;
  }
> = {
  default: {
    iconBg: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
    confirmVariant: 'primary',
    Icon: Info,
  },
  warning: {
    iconBg: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
    confirmVariant: 'primary',
    Icon: AlertTriangle,
  },
  danger: {
    iconBg: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
    confirmVariant: 'danger',
    Icon: ShieldAlert,
  },
};

const MAX_WIDTH_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
};

/**
 * Accessible, responsive confirmation dialog with keyboard focus trapping,
 * Escape dismissal, background inert isolation, body scroll lock, and loading-safe submit guards.
 */
export function ConfirmationModal({
  isOpen,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'default',
  maxWidth = 'md',
  isLoading = false,
  confirmDisabled = false,
  closeOnBackdropClick = true,
  onConfirm,
  onCancel,
  children,
}: ConfirmationModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const hostRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const onCancelRef = useRef(onCancel);
  const isLoadingRef = useRef(isLoading);

  onCancelRef.current = onCancel;
  isLoadingRef.current = isLoading;

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        previousFocusRef.current?.focus();
        previousFocusRef.current = null;
      }
      return;
    }

    wasOpenRef.current = true;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Isolate background sibling subtrees from pointer and keyboard interaction while open.
    const siblingRestorers: Array<() => void> = [];
    for (const child of Array.from(document.body.children)) {
      if (
        child instanceof HTMLElement &&
        child !== hostRef.current &&
        !child.contains(dialogRef.current)
      ) {
        const hadInert = child.hasAttribute('inert');
        const prevAriaHidden = child.getAttribute('aria-hidden');
        child.setAttribute('inert', '');
        child.setAttribute('aria-hidden', 'true');
        siblingRestorers.push(() => {
          if (!hadInert) {
            child.removeAttribute('inert');
          }
          if (prevAriaHidden === null) {
            child.removeAttribute('aria-hidden');
          } else {
            child.setAttribute('aria-hidden', prevAriaHidden);
          }
        });
      }
    }

    // Focus safe non-destructive initial control inside the dialog.
    const initialFocusTarget =
      cancelButtonRef.current ??
      closeButtonRef.current ??
      dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR) ??
      null;
    initialFocusTarget?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (!isLoadingRef.current) {
          event.preventDefault();
          onCancelRef.current();
        }
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) {
        return;
      }

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => !el.hasAttribute('disabled'));

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const insideDialog = active ? dialogRef.current.contains(active) : false;

      if (event.shiftKey) {
        if (!insideDialog || active === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!insideDialog || active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      for (const restore of siblingRestorers) {
        restore();
      }
    };
  }, [isOpen]);

  // Restore focus on unmount if modal unmounted directly while open.
  useEffect(() => {
    return () => {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        previousFocusRef.current?.focus();
        previousFocusRef.current = null;
      }
    };
  }, []);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  const { iconBg, confirmVariant, Icon } = TONE_META[tone];
  const isConfirmBlocked = Boolean(confirmDisabled || isLoading);

  const modalNode = (
    <div
      ref={hostRef}
      data-pms-modal-host="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
    >
      {/* Backdrop */}
      <div
        data-testid="confirmation-modal-backdrop"
        onClick={() => {
          if (closeOnBackdropClick && !isLoading) {
            onCancel();
          }
        }}
        className="fixed inset-0 bg-[#0F172A]/50 transition-opacity"
      />

      {/* Dialog Surface */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className={`relative z-10 flex max-h-[calc(100vh-1.5rem)] w-full flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-xl ${MAX_WIDTH_CLASSES[maxWidth]}`}
      >
        <div className="flex shrink-0 items-start justify-between gap-3 px-5 pt-5 pb-3 sm:px-6 sm:pt-6">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${iconBg}`}
              aria-hidden="true"
            >
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <h3
              id={titleId}
              className="text-base leading-6 font-semibold text-[#0F172A] sm:text-[17px]"
            >
              {title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            disabled={isLoading}
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-4 sm:px-6">
          <p
            id={descriptionId}
            className="text-sm leading-6 text-[#475569] break-words"
          >
            {description}
          </p>

          {children && (
            <div className="mt-3 text-sm text-[#0F172A]">
              {children}
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-end sm:gap-2.5 sm:px-6">
          <Button
            ref={cancelButtonRef}
            variant="secondary"
            size="sm"
            disabled={isLoading}
            onClick={onCancel}
            className="w-full sm:w-auto"
          >
            {cancelLabel}
          </Button>
          <Button
            variant={confirmVariant}
            size="sm"
            isLoading={isLoading}
            disabled={isConfirmBlocked}
            onClick={onConfirm}
            className="w-full sm:w-auto"
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalNode, document.body);
}
