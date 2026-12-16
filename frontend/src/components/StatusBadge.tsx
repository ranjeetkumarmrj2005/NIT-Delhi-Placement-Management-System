import type { ReactNode } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  ShieldCheck,
  XCircle,
  type LucideIcon,
} from 'lucide-react';
import type {
  StatusBadgeSize,
  StatusPresetKey,
  StatusTone,
} from '../types/ui';

export interface StatusBadgeProps {
  tone: StatusTone;
  children: ReactNode;
  size?: StatusBadgeSize;
  showDot?: boolean;
  /** Optional semantic icon displayed instead of the status dot for stronger non-color cues. */
  icon?: ReactNode;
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

const SIZE_CLASSES: Record<StatusBadgeSize, string> = {
  sm: 'gap-1 px-2 py-0.5 text-[11px] leading-4',
  md: 'gap-1.5 px-2.5 py-1 text-xs leading-4',
};

/**
 * Semantic status pill shared across verification, eligibility, applications, and imports.
 * Always pairs readable text labels with dot or icon markers rather than color alone.
 */
export function StatusBadge({
  tone,
  children,
  size = 'md',
  showDot = true,
  icon,
  className = '',
}: StatusBadgeProps) {
  const styles = TONE_CLASSES[tone];

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium whitespace-nowrap ${SIZE_CLASSES[size]} ${styles.container} ${className}`}
    >
      {icon ? (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      ) : (
        showDot && (
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`}
            aria-hidden="true"
          />
        )
      )}
      <span>{children}</span>
    </span>
  );
}

export const STATUS_PRESETS: Record<
  StatusPresetKey,
  { label: string; tone: StatusTone; Icon: LucideIcon }
> = {
  pending: { label: 'Pending', tone: 'pending', Icon: Clock },
  verified: { label: 'Verified', tone: 'verified', Icon: ShieldCheck },
  approved: { label: 'Approved', tone: 'verified', Icon: CheckCircle2 },
  rejected: { label: 'Rejected', tone: 'flagged', Icon: XCircle },
  in_review: { label: 'In Review', tone: 'applied', Icon: Eye },
};

export interface StatusIndicatorProps {
  status: StatusPresetKey;
  label?: string;
  size?: StatusBadgeSize;
  showIcon?: boolean;
  className?: string;
}

/**
 * Preset status indicator pairing plain-English text labels with non-color icon cues.
 */
export function StatusIndicator({
  status,
  label,
  size = 'md',
  showIcon = true,
  className = '',
}: StatusIndicatorProps) {
  const preset = STATUS_PRESETS[status];
  const Icon = preset.Icon;
  const iconSizeClass = size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5';

  return (
    <StatusBadge
      tone={preset.tone}
      size={size}
      showDot={!showIcon}
      icon={
        showIcon ? (
          <Icon className={iconSizeClass} aria-hidden="true" />
        ) : undefined
      }
      className={className}
    >
      {label ?? preset.label}
    </StatusBadge>
  );
}
