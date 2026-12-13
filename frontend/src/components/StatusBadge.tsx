import type { ReactNode } from 'react';
import type { StatusTone } from '../types/ui';

export interface StatusBadgeProps {
  tone: StatusTone;
  children: ReactNode;
  showDot?: boolean;
  className?: string;
}

const TONE_CLASSES: Record<
  StatusTone,
  { container: string; dot: string }
> = {
  verified: {
    container: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
    dot: 'bg-[#047857]',
  },
  pending: {
    container: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
    dot: 'bg-[#B45309]',
  },
  flagged: {
    container: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
    dot: 'bg-[#B91C1C]',
  },
  applied: {
    container: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
    dot: 'bg-[#1D4ED8]',
  },
  neutral: {
    container: 'bg-[#F1F5F9] text-[#475569] border-[#CBD5E1]',
    dot: 'bg-[#475569]',
  },
};

/**
 * Semantic status pill shared across verification, eligibility, applications, and imports.
 */
export function StatusBadge({
  tone,
  children,
  showDot = true,
  className = '',
}: StatusBadgeProps) {
  const styles = TONE_CLASSES[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs leading-4 font-medium ${styles.container} ${className}`}
    >
      {showDot && (
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`}
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </span>
  );
}
