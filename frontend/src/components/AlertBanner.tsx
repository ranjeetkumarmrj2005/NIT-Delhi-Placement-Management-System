import type { ReactNode } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import type { AlertTone } from '../types/ui';

export interface AlertBannerProps {
  tone: AlertTone;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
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
  className = '',
}: AlertBannerProps) {
  const { wrapper, iconColor, Icon } = ALERT_STYLES[tone];
  const ariaRole = tone === 'error' || tone === 'warning' ? 'alert' : 'status';

  return (
    <div
      role={ariaRole}
      className={`flex flex-col gap-3 rounded-[10px] border px-4 py-3.5 sm:flex-row sm:items-start sm:justify-between ${wrapper} ${className}`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`} aria-hidden="true" />
        <div className="space-y-1 text-sm">
          <p className="font-semibold">{title}</p>
          {children && <div className="text-xs leading-5 opacity-95">{children}</div>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
