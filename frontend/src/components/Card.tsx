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
      className={`rounded-[10px] border border-[#E2E8F0] bg-white shadow-[0_1px_2px_0_rgba(15,23,42,0.04)] ${hoverStyle} ${className}`}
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
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8F0] px-5 py-4 sm:px-6">
      <div className="space-y-0.5">
        <h2 className="text-[15px] leading-[22px] font-semibold text-[#0F172A]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs leading-4 text-[#475569]">{subtitle}</p>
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
  return <div className={`px-5 py-4 sm:px-6 sm:py-5 ${className}`}>{children}</div>;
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
      className={`border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 sm:px-6 rounded-b-[10px] ${className}`}
    >
      {children}
    </div>
  );
}

export interface KpiCardProps {
  label: string;
  value: string | number;
  helper?: string;
  badge?: ReactNode;
}

/**
 * Dashboard metric card using monospace tabular digits for aligned KPI comparisons.
 */
export function KpiCard({ label, value, helper, badge }: KpiCardProps) {
  return (
    <Card interactive className="p-5">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium tracking-wide text-[#475569] uppercase">
          {label}
        </p>
        {badge}
      </div>
      <p className="mt-2 font-mono text-2xl leading-8 font-semibold text-[#0F172A] tabular-nums">
        {value}
      </p>
      {helper && <p className="mt-1 text-xs text-[#64748B]">{helper}</p>}
    </Card>
  );
}
