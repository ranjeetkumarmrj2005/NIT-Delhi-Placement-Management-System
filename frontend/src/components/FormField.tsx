import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  helperText?: string;
  error?: string;
  children: ReactNode;
}

/**
 * Accessible form wrapper binding labels, helper hints, and inline validation errors.
 */
export function FormField({
  id,
  label,
  required = false,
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
        {label}
        {required && (
          <span className="ml-1 text-[#B91C1C]" aria-hidden="true">
            *
          </span>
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
}

/**
 * Styled text input supporting editable, validation-error, and read-only locked states.
 */
export function TextInput({
  hasError = false,
  monospace = false,
  readOnly = false,
  className = '',
  ...rest
}: TextInputProps) {
  const stateClasses = hasError
    ? 'border-[#B91C1C] bg-[#FEF2F2] text-[#0F172A] focus-visible:outline-[#B91C1C]'
    : readOnly
      ? 'border-[#E2E8F0] bg-[#F1F5F9] text-[#475569] cursor-default'
      : 'border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#94A3B8] focus-visible:outline-[#2563EB]';

  const fontClass = monospace ? 'font-mono tabular-nums' : '';

  return (
    <input
      readOnly={readOnly}
      aria-invalid={hasError || undefined}
      className={`h-11 w-full rounded-lg border px-3.5 text-sm transition-colors duration-150 placeholder:text-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-1 disabled:cursor-not-allowed disabled:opacity-60 sm:h-10 ${stateClasses} ${fontClass} ${className}`}
      {...rest}
    />
  );
}

export interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

/**
 * Styled select control matching TextInput borders, focus rings, and validation states.
 */
export function SelectInput({
  hasError = false,
  className = '',
  children,
  ...rest
}: SelectInputProps) {
  const stateClasses = hasError
    ? 'border-[#B91C1C] bg-[#FEF2F2] text-[#0F172A] focus-visible:outline-[#B91C1C]'
    : 'border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#94A3B8] focus-visible:outline-[#2563EB]';

  return (
    <select
      aria-invalid={hasError || undefined}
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
  const stateClasses = hasError
    ? 'border-[#B91C1C] bg-[#FEF2F2] text-[#0F172A] focus-visible:outline-[#B91C1C]'
    : readOnly
      ? 'border-[#E2E8F0] bg-[#F1F5F9] text-[#475569] cursor-default'
      : 'border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#94A3B8] focus-visible:outline-[#2563EB]';

  return (
    <textarea
      readOnly={readOnly}
      aria-invalid={hasError || undefined}
      className={`min-h-[92px] w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors duration-150 placeholder:text-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-1 disabled:cursor-not-allowed disabled:opacity-60 ${stateClasses} ${className}`}
      {...rest}
    />
  );
}
