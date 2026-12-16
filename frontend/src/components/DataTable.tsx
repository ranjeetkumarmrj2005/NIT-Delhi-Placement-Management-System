import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ErrorState, type ErrorStateProps } from './BoundaryStates';
import { Card } from './Card';
import { EmptyState, type EmptyStateProps } from './EmptyState';
import { SkeletonBlock } from './SkeletonBlock';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right';
  monospace?: boolean;
  /** Role-aware column filter; hidden columns are never rendered into the DOM. */
  hidden?: boolean;
  headerClassName?: string;
  cellClassName?: string;
  render: (row: T, index: number) => ReactNode;
}

export interface DataTableProps<T> {
  columns: readonly DataTableColumn<T>[];
  rows: readonly T[];
  getRowKey: (row: T, index: number) => string;
  caption?: string;
  ariaLabel?: string;
  minWidthClassName?: string;
  isLoading?: boolean;
  loadingRows?: number;
  loadingLabel?: string;
  error?: Omit<ErrorStateProps, 'className'> | null;
  emptyState?: Omit<EmptyStateProps, 'icon'> & { icon?: ReactNode };
  disabled?: boolean;
  onRowClick?: (row: T) => void;
  className?: string;
}

/**
 * Reusable accessible data table supporting role-filtered columns, skeleton loading,
 * empty states, error states, disabled interaction guards, and horizontal mobile scrolling.
 */
export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  caption,
  ariaLabel,
  minWidthClassName = 'min-w-[520px]',
  isLoading = false,
  loadingRows = 4,
  loadingLabel = 'Loading table records...',
  error = null,
  emptyState,
  disabled = false,
  onRowClick,
  className = '',
}: DataTableProps<T>) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [hasHorizontalOverflow, setHasHorizontalOverflow] = useState(false);

  const visibleColumns = columns.filter((col) => !col.hidden);
  const hasDataRows = !isLoading && !error && rows.length > 0;

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!hasDataRows || !el) {
      setHasHorizontalOverflow(false);
      return;
    }

    const updateOverflow = () => {
      const overflowing = el.scrollWidth > el.clientWidth;
      setHasHorizontalOverflow((prev) =>
        prev === overflowing ? prev : overflowing,
      );
    };

    updateOverflow();

    if (typeof ResizeObserver === 'function') {
      const observer = new ResizeObserver(updateOverflow);
      observer.observe(el);
      if (el.firstElementChild) {
        observer.observe(el.firstElementChild);
      }
      window.addEventListener('resize', updateOverflow);
      return () => {
        observer.disconnect();
        window.removeEventListener('resize', updateOverflow);
      };
    }

    window.addEventListener('resize', updateOverflow);
    return () => window.removeEventListener('resize', updateOverflow);
  }, [hasDataRows, rows.length, visibleColumns.length, minWidthClassName, disabled]);

  if (isLoading) {
    const safeRows = Math.max(1, loadingRows);

    return (
      <Card className={`overflow-hidden ${className}`}>
        <div
          role="status"
          aria-live="polite"
          aria-busy="true"
          className="overflow-x-auto"
        >
          <span className="sr-only">{loadingLabel}</span>
          <table aria-label={ariaLabel} className={`w-full text-left text-sm ${minWidthClassName}`}>
            {caption && <caption className="sr-only">{caption}</caption>}
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[13px] text-[#64748B]">
                {visibleColumns.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    className={`px-4 py-3 font-semibold ${
                      col.align === 'right' ? 'text-right' : 'text-left'
                    } ${col.headerClassName ?? ''}`}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {Array.from({ length: safeRows }).map((_, rowIdx) => (
                <tr key={rowIdx}>
                  {visibleColumns.map((col) => (
                    <td key={col.key} className="px-4 py-3.5">
                      <SkeletonBlock className="h-4 w-4/5" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <ErrorState
        title={error.title}
        description={error.description}
        details={error.details}
        onRetry={error.onRetry}
        retryLabel={error.retryLabel}
        onDismiss={error.onDismiss}
        action={error.action}
        className={className}
      />
    );
  }

  if (rows.length === 0) {
    return (
      <div className={className}>
        <EmptyState
          title={emptyState?.title ?? 'No matching records'}
          description={
            emptyState?.description ??
            'No items match the current view or filter selection.'
          }
          icon={emptyState?.icon}
          action={emptyState?.action}
        />
      </div>
    );
  }

  const isRowInteractive = Boolean(onRowClick && !disabled);
  const isScrollRegionFocusable = hasHorizontalOverflow && !disabled;
  const scrollRegionLabel = ariaLabel
    ? `${ariaLabel} horizontal scroll`
    : caption
      ? `${caption} horizontal scroll`
      : 'Scrollable data table';

  return (
    <Card
      className={`overflow-hidden ${disabled ? 'opacity-65' : ''} ${className}`}
    >
      <div
        ref={scrollContainerRef}
        role={isScrollRegionFocusable ? 'region' : undefined}
        aria-label={isScrollRegionFocusable ? scrollRegionLabel : undefined}
        tabIndex={isScrollRegionFocusable ? 0 : undefined}
        aria-disabled={disabled || undefined}
        className={`overflow-x-auto ${
          isScrollRegionFocusable
            ? 'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563EB]'
            : ''
        } ${disabled ? 'pointer-events-none select-none' : ''}`}
      >
        <table
          aria-label={ariaLabel}
          className={`w-full text-left text-sm ${minWidthClassName}`}
        >
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[13px] text-[#64748B]">
              {visibleColumns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={`px-4 py-3 font-semibold ${
                    col.align === 'right' ? 'text-right' : 'text-left'
                  } ${col.headerClassName ?? ''}`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {rows.map((row, rowIndex) => (
              <tr
                key={getRowKey(row, rowIndex)}
                onClick={isRowInteractive ? () => onRowClick?.(row) : undefined}
                tabIndex={isRowInteractive ? 0 : undefined}
                onKeyDown={
                  isRowInteractive
                    ? (event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          onRowClick?.(row);
                        }
                      }
                    : undefined
                }
                className={
                  isRowInteractive
                    ? 'cursor-pointer transition-colors hover:bg-[#F8FAFC] focus-visible:bg-[#EFF6FF] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563EB]'
                    : 'transition-colors hover:bg-[#F8FAFC]/60'
                }
              >
                {visibleColumns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-4 py-3.5 text-[#0F172A] ${
                      col.align === 'right' ? 'text-right tabular-nums' : 'text-left'
                    } ${col.monospace ? 'font-mono tabular-nums' : ''} ${col.cellClassName ?? ''}`}
                  >
                    {col.render(row, rowIndex)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
