import type { ReactNode } from 'react';
import { AlertCircle, Lock, RefreshCw } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';
import { SkeletonBlock, SkeletonCard } from './SkeletonBlock';

export interface LoadingStateProps {
  label?: string;
  variant?: 'cards' | 'list' | 'form';
  count?: number;
  className?: string;
}

/**
 * Accessible skeleton loading region preserving page geometry without misleading fake copy.
 */
export function LoadingState({
  label = 'Loading content...',
  variant = 'cards',
  count = 3,
  className = '',
}: LoadingStateProps) {
  const safeCount = Math.max(1, count);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={className}
    >
      <span className="sr-only">{label}</span>
      {variant === 'cards' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: safeCount }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      )}

      {variant === 'list' && (
        <Card className="divide-y divide-[#E2E8F0] p-5">
          {Array.from({ length: safeCount }).map((_, idx) => (
            <div key={idx} className="space-y-2 py-3.5 first:pt-0 last:pb-0">
              <SkeletonBlock className="h-4 w-2/5" />
              <SkeletonBlock className="h-3.5 w-4/5" />
            </div>
          ))}
        </Card>
      )}

      {variant === 'form' && (
        <Card className="space-y-5 p-5 sm:p-6">
          {Array.from({ length: safeCount }).map((_, idx) => (
            <div key={idx} className="space-y-2">
              <SkeletonBlock className="h-3.5 w-28" />
              <SkeletonBlock className="h-10 w-full rounded-lg" />
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}

export interface ErrorStateProps {
  title?: string;
  description: string;
  details?: readonly string[];
  onRetry?: () => void;
  retryLabel?: string;
  onDismiss?: () => void;
  action?: ReactNode;
  className?: string;
}

/**
 * Plain-English recoverable error card matching UI_WIREFRAMES.md §2.3.
 */
export function ErrorState({
  title = 'Unable to load this information',
  description,
  details,
  onRetry,
  retryLabel = 'Try Again',
  onDismiss,
  action,
  className = '',
}: ErrorStateProps) {
  return (
    <Card
      className={`border-[#FECACA] bg-[#FEF2F2]/60 px-5 py-7 sm:px-6 ${className}`}
    >
      <div role="alert" className="mx-auto max-w-lg text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#FECACA] bg-white text-[#B91C1C]">
          <AlertCircle className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-3 text-base leading-6 font-semibold text-[#991B1B]">
          {title}
        </h3>
        <p className="mt-1.5 text-sm leading-6 text-[#7F1D1D]">{description}</p>

        {details && details.length > 0 && (
          <ul className="mt-3 space-y-1 rounded-lg border border-[#FECACA] bg-white px-4 py-3 text-left text-[13px] leading-5 text-[#991B1B]">
            {details.map((item) => (
              <li key={item} className="list-disc ml-4">
                {item}
              </li>
            ))}
          </ul>
        )}

        {(onRetry || onDismiss || action) && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {onRetry && (
              <Button
                variant="danger"
                size="sm"
                leftIcon={<RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />}
                onClick={onRetry}
              >
                {retryLabel}
              </Button>
            )}
            {onDismiss && (
              <Button variant="secondary" size="sm" onClick={onDismiss}>
                Dismiss
              </Button>
            )}
            {action}
          </div>
        )}
      </div>
    </Card>
  );
}

export interface AccessDeniedStateProps {
  title?: string;
  description?: string;
  onReturn?: () => void;
  returnLabel?: string;
  action?: ReactNode;
  className?: string;
}

/**
 * Neutral permission-restriction state (fail-closed UI notice; real access checks run on backend).
 */
export function AccessDeniedState({
  title = 'Access Restricted',
  description = 'You do not have permission to view this page or perform this action.',
  onReturn,
  returnLabel = 'Return to Dashboard',
  action,
  className = '',
}: AccessDeniedStateProps) {
  return (
    <Card className={`px-5 py-8 text-center sm:px-6 ${className}`}>
      <div role="status" className="mx-auto max-w-md">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F1F5F9] text-[#475569]">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-3 text-base leading-6 font-semibold text-[#0F172A]">
          {title}
        </h3>
        <p className="mt-1.5 text-sm leading-6 text-[#475569]">{description}</p>
        {(onReturn || action) && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {onReturn && (
              <Button variant="secondary" size="sm" onClick={onReturn}>
                {returnLabel}
              </Button>
            )}
            {action}
          </div>
        )}
      </div>
    </Card>
  );
}
