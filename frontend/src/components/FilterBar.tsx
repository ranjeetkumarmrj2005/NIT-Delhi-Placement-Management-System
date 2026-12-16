import type { ReactNode } from 'react';
import { FilterX } from 'lucide-react';
import { Button } from './Button';
import { SearchInput, SelectInput } from './FormField';

export interface FilterSelectOption {
  value: string;
  label: string;
}

export interface FilterBarSelectConfig {
  id: string;
  label: string;
  value: string;
  options: readonly FilterSelectOption[];
  onChange: (nextValue: string) => void;
  disabled?: boolean;
  /** Role-aware visibility flag; hidden filters are omitted from the DOM. */
  hidden?: boolean;
}

export interface FilterBarProps {
  searchValue: string;
  onSearchChange: (nextValue: string) => void;
  searchId?: string;
  searchLabel?: string;
  searchPlaceholder?: string;
  filters?: readonly FilterBarSelectConfig[];
  onClearFilters?: () => void;
  hasActiveFilters?: boolean;
  resultSummary?: string;
  actions?: ReactNode;
  disabled?: boolean;
  isLoading?: boolean;
  className?: string;
}

/**
 * Reusable search and filter toolbar supporting role-filtered dropdowns and accessible resets.
 */
export function FilterBar({
  searchValue,
  onSearchChange,
  searchId = 'table-search-input',
  searchLabel = 'Search records',
  searchPlaceholder = 'Search records...',
  filters = [],
  onClearFilters,
  hasActiveFilters,
  resultSummary,
  actions,
  disabled = false,
  isLoading = false,
  className = '',
}: FilterBarProps) {
  const visibleFilters = filters.filter((filter) => !filter.hidden);
  const inferredActive =
    searchValue.trim().length > 0 ||
    visibleFilters.some(
      (filter) => filter.value !== '' && filter.value !== 'all',
    );
  const isFilterActive = hasActiveFilters ?? inferredActive;
  const controlsDisabled = Boolean(disabled || isLoading);

  return (
    <div
      role="search"
      aria-label={`${searchLabel} controls`}
      className={`rounded-xl border border-[#E2E8F0] bg-white p-3.5 shadow-sm sm:p-4 ${className}`}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="w-full sm:max-w-xs">
            <label htmlFor={searchId} className="sr-only">
              {searchLabel}
            </label>
            <SearchInput
              id={searchId}
              value={searchValue}
              placeholder={searchPlaceholder}
              disabled={disabled}
              isLoading={isLoading}
              onChange={(event) => onSearchChange(event.target.value)}
              onClear={() => onSearchChange('')}
            />
          </div>

          {visibleFilters.map((filter) => (
            <div key={filter.id} className="w-full sm:w-auto sm:min-w-[164px]">
              <label htmlFor={filter.id} className="sr-only">
                {filter.label}
              </label>
              <SelectInput
                id={filter.id}
                aria-label={filter.label}
                value={filter.value}
                disabled={Boolean(controlsDisabled || filter.disabled)}
                onChange={(event) => filter.onChange(event.target.value)}
              >
                {filter.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectInput>
            </div>
          ))}

          {onClearFilters && (
            <Button
              variant="ghost"
              size="sm"
              disabled={!isFilterActive || controlsDisabled}
              leftIcon={<FilterX className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={onClearFilters}
            >
              Clear Filters
            </Button>
          )}
        </div>

        {(resultSummary || actions) && (
          <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
            {resultSummary && (
              <p
                role="status"
                aria-live="polite"
                className="text-[13px] font-medium text-[#64748B] tabular-nums"
              >
                {resultSummary}
              </p>
            )}
            {actions && (
              <div className="flex flex-wrap items-center gap-2">{actions}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
