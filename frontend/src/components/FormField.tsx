import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';
import { AlertCircle, Loader2, Search, X } from 'lucide-react';

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  optionalHint?: boolean;
  helperText?: string;
  error?: string;
  children: ReactNode;
}

function getControlStateClasses(
  hasError: boolean,
  readOnly: boolean,
): string {
  if (hasError) {
    return 'border-[#B91C1C] bg-[#FEF2F2] text-[#0F172A] focus-visible:outline-[#B91C1C]';
  }
  if (readOnly) {
    return 'border-[#E2E8F0] bg-[#F1F5F9] text-[#475569] cursor-default';
  }
  return 'border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#94A3B8] focus-visible:outline-[#2563EB]';
}

/**
 * Accessible form wrapper binding labels, helper hints, and inline validation errors.
 */
export function FormField({
  id,
  label,
  required = false,
  optionalHint = false,
  helperText,
  error,
  children,
}: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm leading-5 font-medium text-[#0F172A]"
      >
        <span>{label}</span>
        {required ? (
          <span className="ml-1 text-[#B91C1C]" aria-hidden="true">
            *
          </span>
        ) : (
          optionalHint && (
            <span className="ml-1.5 text-xs font-normal text-[#64748B]">
              (Optional)
            </span>
          )
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-[13px] leading-5 text-[#B91C1C]">
          {error}
        </p>
      ) : (
        helperText && (
          <p id={`${id}-helper`} className="text-[13px] leading-5 text-[#64748B]">
            {helperText}
          </p>
        )
      )}
    </div>
  );
}

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
  monospace?: boolean;
  isLoading?: boolean;
}

/**
 * Styled text input supporting editable, validation-error, read-only locked, and loading states.
 */
export function TextInput({
  hasError = false,
  monospace = false,
  readOnly = false,
  isLoading = false,
  disabled,
  className = '',
  ...rest
}: TextInputProps) {
  const stateClasses = getControlStateClasses(hasError, readOnly);
  const fontClass = monospace ? 'font-mono tabular-nums' : '';
  const isDisabled = Boolean(disabled || isLoading);
  const paddingRightClass = isLoading ? 'pr-9' : '';

  const inputElement = (
    <input
      readOnly={readOnly}
      disabled={isDisabled}
      aria-invalid={hasError || undefined}
      aria-busy={isLoading || undefined}
      className={`h-11 w-full rounded-lg border px-3.5 text-sm transition-colors duration-150 placeholder:text-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-1 disabled:cursor-not-allowed disabled:opacity-60 sm:h-10 ${stateClasses} ${fontClass} ${paddingRightClass} ${className}`}
      {...rest}
    />
  );

  if (!isLoading) {
    return inputElement;
  }

  return (
    <div className="relative">
      {inputElement}
      <Loader2
        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 animate-spin text-[#64748B]"
        aria-hidden="true"
      />
    </div>
  );
}

export interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  hasError?: boolean;
  isLoading?: boolean;
  onClear?: () => void;
}

/**
 * Reusable search input with leading search icon, optional clear button, and loading state.
 */
export function SearchInput({
  hasError = false,
  isLoading = false,
  disabled,
  readOnly = false,
  value,
  onClear,
  className = '',
  ...rest
}: SearchInputProps) {
  const isDisabled = Boolean(disabled || isLoading);
  const hasValue = typeof value === 'string' && value.length > 0;
  const showClear = Boolean(hasValue && onClear && !isDisabled && !readOnly);
  const stateClasses = getControlStateClasses(hasError, readOnly);

  return (
    <div className="relative">
      <Search
        className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        readOnly={readOnly}
        disabled={isDisabled}
        aria-invalid={hasError || undefined}
        aria-busy={isLoading || undefined}
        className={`h-11 w-full rounded-lg border pr-9 pl-9 text-sm transition-colors duration-150 placeholder:text-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-1 disabled:cursor-not-allowed disabled:opacity-60 sm:h-10 ${stateClasses} ${className}`}
        {...rest}
      />
      {isLoading ? (
        <Loader2
          className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 animate-spin text-[#64748B]"
          aria-hidden="true"
        />
      ) : (
        showClear && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="absolute top-1/2 right-1.5 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )
      )}
    </div>
  );
}

export interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
  isLoading?: boolean;
}

/**
 * Styled select control matching TextInput borders, focus rings, and validation states.
 */
export function SelectInput({
  hasError = false,
  isLoading = false,
  disabled,
  className = '',
  children,
  ...rest
}: SelectInputProps) {
  const stateClasses = getControlStateClasses(hasError, false);
  const isDisabled = Boolean(disabled || isLoading);

  return (
    <select
      disabled={isDisabled}
      aria-invalid={hasError || undefined}
      aria-busy={isLoading || undefined}
      className={`h-11 w-full rounded-lg border px-3.5 text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 disabled:cursor-not-allowed disabled:opacity-60 sm:h-10 ${stateClasses} ${className}`}
      {...rest}
    >
      {children}
    </select>
  );
}

export interface TextareaInputProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

/**
 * Styled multi-line textarea matching TextInput borders, focus rings, and validation states.
 */
export function TextareaInput({
  hasError = false,
  readOnly = false,
  className = '',
  ...rest
}: TextareaInputProps) {
  const stateClasses = getControlStateClasses(hasError, readOnly);

  return (
    <textarea
      readOnly={readOnly}
      aria-invalid={hasError || undefined}
      className={`min-h-[92px] w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors duration-150 placeholder:text-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-1 disabled:cursor-not-allowed disabled:opacity-60 ${stateClasses} ${className}`}
      {...rest}
    />
  );
}

export interface CheckboxFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  id: string;
  label: string;
  description?: string;
  error?: string;
  hasError?: boolean;
}

/**
 * Accessible checkbox control with description and inline validation support.
 */
export function CheckboxField({
  id,
  label,
  description,
  error,
  hasError = false,
  required = false,
  disabled,
  className = '',
  ...rest
}: CheckboxFieldProps) {
  const showError = Boolean(error || hasError);
  const describedBy = error
    ? `${id}-error`
    : description
      ? `${id}-description`
      : undefined;

  return (
    <div className={`space-y-1 ${className}`}>
      <label
        htmlFor={id}
        className={`flex min-h-10 items-start gap-3 rounded-lg border px-3.5 py-2.5 transition-colors duration-150 ${
          showError
            ? 'border-[#B91C1C] bg-[#FEF2F2]/60'
            : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
        } ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
      >
        <input
          id={id}
          type="checkbox"
          required={required}
          disabled={disabled}
          aria-invalid={showError || undefined}
          aria-describedby={describedBy}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#CBD5E1] accent-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          {...rest}
        />
        <span className="min-w-0 space-y-0.5">
          <span className="block text-sm leading-5 font-medium text-[#0F172A]">
            {label}
            {required && (
              <span className="ml-1 text-[#B91C1C]" aria-hidden="true">
                *
              </span>
            )}
          </span>
          {description && (
            <span
              id={`${id}-description`}
              className="block text-[13px] leading-5 text-[#64748B]"
            >
              {description}
            </span>
          )}
        </span>
      </label>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-[13px] leading-5 text-[#B91C1C]">
          {error}
        </p>
      )}
    </div>
  );
}

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupFieldProps {
  name: string;
  legend: string;
  options: readonly RadioOption[];
  value?: string;
  onChange?: (nextValue: string) => void;
  required?: boolean;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  orientation?: 'vertical' | 'horizontal';
}

/**
 * Accessible radio-button group using native fieldset/legend semantics.
 */
export function RadioGroupField({
  name,
  legend,
  options,
  value,
  onChange,
  required = false,
  helperText,
  error,
  disabled = false,
  orientation = 'vertical',
}: RadioGroupFieldProps) {
  const layoutClass =
    orientation === 'horizontal'
      ? 'grid grid-cols-1 gap-2.5 sm:grid-cols-2'
      : 'space-y-2';

  return (
    <fieldset disabled={disabled} className="space-y-2">
      <legend className="text-sm leading-5 font-medium text-[#0F172A]">
        {legend}
        {required && (
          <span className="ml-1 text-[#B91C1C]" aria-hidden="true">
            *
          </span>
        )}
      </legend>

      <div className={layoutClass}>
        {options.map((option) => {
          const optionId = `${name}-${option.value}`;
          const isSelected = value === option.value;
          const isOptionDisabled = Boolean(disabled || option.disabled);

          return (
            <label
              key={option.value}
              htmlFor={optionId}
              className={`flex min-h-10 items-start gap-3 rounded-lg border px-3.5 py-2.5 transition-colors duration-150 ${
                error
                  ? 'border-[#B91C1C] bg-[#FEF2F2]/50'
                  : isSelected
                    ? 'border-[#2563EB] bg-[#EFF6FF]/60'
                    : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
              } ${isOptionDisabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
            >
              <input
                id={optionId}
                type="radio"
                name={name}
                value={option.value}
                checked={isSelected}
                disabled={isOptionDisabled}
                aria-invalid={Boolean(error) || undefined}
                onChange={() => onChange?.(option.value)}
                className="mt-0.5 h-4 w-4 shrink-0 border-[#CBD5E1] accent-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              />
              <span className="min-w-0 space-y-0.5">
                <span className="block text-sm leading-5 font-medium text-[#0F172A]">
                  {option.label}
                </span>
                {option.description && (
                  <span className="block text-[13px] leading-5 text-[#64748B]">
                    {option.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>

      {error ? (
        <p role="alert" className="text-[13px] leading-5 text-[#B91C1C]">
          {error}
        </p>
      ) : (
        helperText && (
          <p className="text-[13px] leading-5 text-[#64748B]">{helperText}</p>
        )
      )}
    </fieldset>
  );
}

export interface FormErrorItem {
  fieldId?: string;
  message: string;
}

export interface FormErrorSummaryProps {
  title?: string;
  errors: readonly FormErrorItem[];
  onDismiss?: () => void;
  className?: string;
}

/**
 * Grouped form-level validation alert guiding users to fields requiring correction.
 */
export function FormErrorSummary({
  title = 'Please review the highlighted fields before continuing.',
  errors,
  onDismiss,
  className = '',
}: FormErrorSummaryProps) {
  if (errors.length === 0) {
    return null;
  }

  return (
    <div
      role="alert"
      className={`rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3.5 text-[#991B1B] ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]"
            aria-hidden="true"
          />
          <div className="space-y-1.5">
            <p className="text-sm leading-5 font-semibold">{title}</p>
            <ul className="list-disc space-y-1 pl-4 text-[13px] leading-5">
              {errors.map((err, idx) => (
                <li key={`${err.fieldId ?? 'form'}-${idx}`}>
                  {err.fieldId ? (
                    <a
                      href={`#${err.fieldId}`}
                      onClick={(event) => {
                        const target = document.getElementById(err.fieldId!);
                        if (target) {
                          event.preventDefault();
                          target.focus();
                        }
                      }}
                      className="underline decoration-[#FCA5A5] underline-offset-2 hover:text-[#7F1D1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                    >
                      {err.message}
                    </a>
                  ) : (
                    <span>{err.message}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss validation summary"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#991B1B] transition-colors hover:bg-[#FEE2E2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
