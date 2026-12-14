import type { ReactNode } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import type { AlertTone } from '../types/ui';

export interface AlertBannerProps {
  tone: AlertTone;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  /** Reduces vertical padding and supports inline single-row phrasing for routine notices. */
  compact?: boolean;
  className?: string;
}

const ALERT_STYLES: Record<
  AlertTone,
  { wrapper: string; iconColor: string; Icon: typeof Info }
> = {
  info: {
    wrapper: 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1E3A8A]',
    iconColor: 'text-[#1D4ED8]',
    Icon: Info,
  },
  success: {
    wrapper: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]',
    iconColor: 'text-[#047857]',
    Icon: CheckCircle2,
  },
  warning: {
    wrapper: 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]',
    iconColor: 'text-[#B45309]',
    Icon: AlertTriangle,
  },
  error: {
    wrapper: 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]',
    iconColor: 'text-[#B91C1C]',
    Icon: AlertCircle,
  },
};

/**
 * Accessible banner for lock warnings, discrepancy guards, validation summaries, and pending notices.
 */
export function AlertBanner({
  tone,
  title,
  children,
  action,
  compact = false,
  className = '',
}: AlertBannerProps) {
  const { wrapper, iconColor, Icon } = ALERT_STYLES[tone];
  const ariaRole = tone === 'error' || tone === 'warning' ? 'alert' : 'status';

  if (compact) {
    return (
      <div
        role={ariaRole}
        className={`flex flex-col gap-2.5 rounded-lg border px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-4 ${wrapper} ${className}`}
      >
        <div className="flex items-start gap-2.5 sm:items-center">
          <Icon className={`mt-0.5 h-4 w-4 shrink-0 sm:mt-0 ${iconColor}`} aria-hidden="true" />
          <div className="flex flex-col gap-0.5 text-[13px] leading-5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2">
            <p className="font-semibold">{title}</p>
            {children && <div className="text-[13px] leading-5 opacity-95">{children}</div>}
          </div>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    );
  }

  return (
    <div
      role={ariaRole}
      className={`flex flex-col gap-3 rounded-[10px] border px-4 py-3.5 sm:flex-row sm:items-start sm:justify-between sm:px-5 sm:py-4 ${wrapper} ${className}`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`} aria-hidden="true" />
        <div className="space-y-1 text-sm leading-6">
          <p className="font-semibold">{title}</p>
          {children && <div className="text-xs leading-5 opacity-95">{children}</div>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
