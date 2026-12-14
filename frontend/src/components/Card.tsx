import type { ReactNode } from 'react';

export interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

/**
 * Elevated light container card with hairline border and subtle SaaS shadow.
 */
export function Card({
  children,
  className = '',
  interactive = false,
}: CardProps) {
  const hoverStyle = interactive
    ? 'transition-all duration-150 hover:border-[#CBD5E1] hover:shadow-[0_4px_12px_-2px_rgba(15,23,42,0.06)]'
    : '';

  return (
    <section
      className={`rounded-xl border border-[#E2E8F0] bg-white shadow-sm ${hoverStyle} ${className}`}
    >
      {children}
    </section>
  );
}

export interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export function CardHeader({ title, subtitle, action }: CardHeaderProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8F0] px-5 py-4 sm:px-6 sm:py-5">
      <div className="space-y-1">
        <h2 className="text-base leading-6 font-semibold text-[#0F172A] sm:text-[17px]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[13px] leading-5 text-[#475569]">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function CardContent({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`px-5 py-5 sm:px-6 sm:py-5 ${className}`}>{children}</div>;
}

export function CardFooter({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-b-xl border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 text-[13px] text-[#475569] sm:px-6 ${className}`}
    >
      {children}
    </div>
  );
}

export type KpiIconTone = 'blue' | 'green' | 'amber' | 'slate';

const KPI_ICON_TONE_CLASSES: Record<KpiIconTone, string> = {
  blue: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  green: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
  amber: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
  slate: 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]',
};

export interface KpiCardProps {
  label: string;
  value: string | number;
  helper?: string;
  badge?: ReactNode;
  /** Optional tinted icon chip positioned cleanly beside the KPI header. */
  icon?: ReactNode;
  iconTone?: KpiIconTone;
  /** Opt-in KPI value typography ('mono' preserves JetBrains Mono default; 'sans' enables Inter tabular trial). */
  valueTypography?: 'mono' | 'sans';
}

/**
 * Dashboard metric card supporting aligned tabular digits and optional tinted icon chips.
 */
export function KpiCard({
  label,
  value,
  helper,
  badge,
  icon,
  iconTone = 'slate',
  valueTypography = 'mono',
}: KpiCardProps) {
  const valueFontClass =
    valueTypography === 'sans' ? 'font-sans tabular-nums' : 'font-mono tabular-nums';

  return (
    <Card interactive className="p-5 sm:p-6">
      <div className="flex min-w-0 items-center gap-2.5">
        {icon && (
          <span
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${KPI_ICON_TONE_CLASSES[iconTone]}`}
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
        <p className="text-[13px] leading-5 font-medium tracking-wide text-[#475569] uppercase">
          {label}
        </p>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p
          className={`text-[28px] leading-9 font-semibold text-[#0F172A] sm:text-[32px] sm:leading-10 ${valueFontClass}`}
        >
          {value}
        </p>
        {badge && <div className="shrink-0">{badge}</div>}
      </div>
      {helper && (
        <p className="mt-1.5 text-[13px] leading-5 text-[#64748B]">{helper}</p>
      )}
    </Card>
  );
}
