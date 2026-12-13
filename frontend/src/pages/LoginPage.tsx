import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, Lock, UserPlus, Building2 } from 'lucide-react';
import {
  AlertBanner,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  FormField,
  StatusBadge,
  TextInput,
} from '../components';
import { validateLoginForm, type FieldErrors } from './registrationValidation';

export interface LoginPageProps {
  /** Navigate to the 4-step student registration preview. */
  onNavigateStudentRegistration?: () => void;
  /** Navigate to the optional recruiter access request preview. */
  onNavigateRecruiterRegistration?: () => void;
  /** Optional simulated state preview for UI verification without real auth. */
  simulatedAuthState?: 'idle' | 'submitting' | 'invalid-credentials' | 'deactivated';
}

/**
 * Shared Login page layout prototype.
 * Kept strictly frontend-only: never authenticates, creates sessions, or persists credentials.
 */
export function LoginPage({
  onNavigateStudentRegistration,
  onNavigateRecruiterRegistration,
  simulatedAuthState = 'idle',
}: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors<'email' | 'password'>>({});
  const [previewNotice, setPreviewNotice] = useState<
    'none' | 'validated-preview' | 'forgot-password-info'
  >('none');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateLoginForm({ email, password });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreviewNotice('none');
      return;
    }

    setPreviewNotice('validated-preview');
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader
          title="Sign In to Placement Portal"
          subtitle="Use your placement account details when authentication is connected."
          action={<StatusBadge tone="neutral">UI Preview Only</StatusBadge>}
        />

        <CardContent className="space-y-5">
          <AlertBanner tone="info" title="Frontend Sign-In Layout">
            This screen previews the sign-in layout only. Real authentication,
            session cookies, and role permissions will be enabled in the backend
            security stage.
          </AlertBanner>

          {simulatedAuthState === 'invalid-credentials' && (
            <AlertBanner tone="error" title="Sign-In Failed">
              Invalid credentials or account inactive. Check your details and
              try again.
            </AlertBanner>
          )}

          {simulatedAuthState === 'deactivated' && (
            <AlertBanner tone="warning" title="Account Inactive">
              This account is currently deactivated. Contact your placement
              system administrator for assistance.
            </AlertBanner>
          )}

          {previewNotice === 'validated-preview' &&
            simulatedAuthState === 'idle' && (
              <AlertBanner
                tone="info"
                title="Form Inputs Validated (No Session Created)"
              >
                Client-side formatting checks passed for preview only. No real
                authentication request was sent and no user session was started.
              </AlertBanner>
            )}

          {previewNotice === 'forgot-password-info' && (
            <AlertBanner tone="info" title="Password Recovery Pending Setup">
              Account recovery options depend on the final institutional sign-in
              method confirmed by IT.
            </AlertBanner>
          )}

          {/* Institutional SSO Placeholder (policy pending institutional IT confirmation) */}
          <div className="space-y-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
            <Button
              variant="secondary"
              className="w-full"
              disabled
              aria-disabled="true"
              leftIcon={<Lock className="h-4 w-4" aria-hidden="true" />}
            >
              Continue with Institutional Account
            </Button>
            <p className="text-center text-xs text-[#64748B]">
              Single Sign-On availability is pending confirmation from
              institutional IT.
            </p>
          </div>

          <div className="relative flex items-center py-1" aria-hidden="true">
            <div className="w-full border-t border-[#E2E8F0]" />
            <span className="shrink-0 bg-white px-3 text-xs font-medium tracking-wide text-[#64748B] uppercase">
              Or email sign-in preview
            </span>
            <div className="w-full border-t border-[#E2E8F0]" />
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <FormField
              id="login-email"
              label="Email Address"
              required
              error={errors.email}
              helperText="Use your institutional email (or registered recruiter email)."
            >
              <TextInput
                id="login-email"
                type="email"
                autoComplete="username"
                placeholder="student.roll@example.edu"
                value={email}
                hasError={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? 'login-email-error' : 'login-email-helper'
                }
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
              />
            </FormField>

            <FormField
              id="login-password"
              label="Password"
              required
              error={errors.password}
            >
              <div className="relative">
                <TextInput
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  hasError={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? 'login-password-error' : undefined
                  }
                  className="pr-10"
                  onChange={(event) => {
                    setPassword(event.target.value);
                    if (errors.password) {
                      setErrors((prev) => ({ ...prev, password: undefined }));
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-1.5 my-auto inline-flex h-7 w-7 items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </FormField>

            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => setPreviewNotice('forgot-password-info')}
                className="text-xs font-medium text-[#2563EB] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                Forgot password?
              </button>

              <Button
                type="submit"
                isLoading={simulatedAuthState === 'submitting'}
              >
                {simulatedAuthState === 'submitting'
                  ? 'Signing in...'
                  : 'Sign In'}
              </Button>
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button
            variant="secondary"
            size="sm"
            className="w-full sm:w-auto"
            leftIcon={<UserPlus className="h-3.5 w-3.5" aria-hidden="true" />}
            onClick={onNavigateStudentRegistration}
          >
            Student Registration
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-full sm:w-auto"
            leftIcon={<Building2 className="h-3.5 w-3.5" aria-hidden="true" />}
            onClick={onNavigateRecruiterRegistration}
          >
            Recruiter Access Request (Optional)
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
