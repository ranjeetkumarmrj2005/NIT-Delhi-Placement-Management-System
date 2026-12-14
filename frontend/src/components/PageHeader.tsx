import type { ReactNode } from 'react';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: string[];
  action?: ReactNode;
}

/**
 * Consistent page-top header supporting breadcrumbs and a responsive primary action slot.
 */
export function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  action,
}: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="text-[13px] text-[#64748B]">
            <ol className="flex flex-wrap items-center gap-1.5">
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  <span
                    className={
                      idx === breadcrumbs.length - 1
                        ? 'font-medium text-[#475569]'
                        : undefined
                    }
                  >
                    {crumb}
                  </span>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="text-[26px] leading-8 font-semibold tracking-tight text-[#0F172A] sm:text-[30px] sm:leading-9">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm leading-6 text-[#475569] sm:text-[15px]">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="flex flex-wrap items-center gap-2">{action}</div>}
    </header>
  );
}
