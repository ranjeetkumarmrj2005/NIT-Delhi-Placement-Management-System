import { useState, type FormEvent } from 'react';
import { Building2, Send } from 'lucide-react';
import {
  AlertBanner,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  FormField,
  SelectInput,
  StatusBadge,
  TextareaInput,
  TextInput,
} from '../components';
import {
  INITIAL_RECRUITER_REGISTRATION_DATA,
  type RecruiterRegistrationData,
} from '../types/authRegistration';
import {
  validateRecruiterRegistration,
  type FieldErrors,
} from './registrationValidation';

export interface RecruiterRegistrationPageProps {
  /** Navigate back to the Login screen preview. */
  onNavigateLogin?: () => void;
}

const INDUSTRY_OPTIONS = [
  'Software & Technology',
  'Core Engineering & Manufacturing',
  'Analytics & Consulting',
  'Finance & Fintech',
  'Semiconductors & Hardware',
  'Other',
];

/**
 * Optional Recruiter / Company Access Request layout prototype.
 * Explicitly subject to institutional approval; keeps all state in React memory only.
 */
export function RecruiterRegistrationPage({
  onNavigateLogin,
}: RecruiterRegistrationPageProps) {
  const [formData, setFormData] = useState<RecruiterRegistrationData>(
    INITIAL_RECRUITER_REGISTRATION_DATA,
  );
  const [errors, setErrors] = useState<
    FieldErrors<keyof RecruiterRegistrationData>
  >({});
  const [previewSubmitted, setPreviewSubmitted] = useState(false);

  function updateField<K extends keyof RecruiterRegistrationData>(
    key: K,
    value: RecruiterRegistrationData[K],
  ) {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateRecruiterRegistration(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setPreviewSubmitted(false);
      return;
    }
    setPreviewSubmitted(true);
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader
          title="Recruiter & Company Access Request"
          subtitle="Optional portal request for external hiring partners. Every request requires institutional approval."
          action={<StatusBadge tone="pending">Optional • Approval Required</StatusBadge>}
        />

        <CardContent className="space-y-5">
          <AlertBanner
            tone="warning"
            title="Optional Portal — Subject to Institutional Approval"
          >
            External recruiter self-service depends on institutional approval.
            The Training &amp; Placement Cell can manage recruitment drives
            directly without requiring recruiters to create portal accounts.
          </AlertBanner>

          {errorCount > 0 && (
            <AlertBanner tone="error" title="Check Highlighted Fields">
              Fix the {errorCount} highlighted{' '}
              {errorCount === 1 ? 'field' : 'fields'} below before submitting
              this preview.
            </AlertBanner>
          )}

          {previewSubmitted ? (
            <div className="space-y-4">
              <AlertBanner
                tone="info"
                title="Access Request Preview Validated (Not Submitted)"
              >
                Client-side validation passed for preview only. No request was
                transmitted or stored, and recruiter access remains inactive
                until backend registration and T&amp;P approval workflows are
                implemented.
              </AlertBanner>

              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm text-[#475569]">
                <p className="font-medium text-[#0F172A]">
                  Preview Summary (In-Memory Only)
                </p>
                <p className="mt-1">
                  Company:{' '}
                  <span className="font-medium">{formData.companyName}</span> (
                  {formData.industry})
                </p>
                <p className="mt-0.5">
                  Contact:{' '}
                  <span className="font-medium">{formData.recruiterName}</span>{' '}
                  • {formData.officialEmail}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  variant="secondary"
                  onClick={() => setPreviewSubmitted(false)}
                >
                  Edit Request Preview
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setFormData(INITIAL_RECRUITER_REGISTRATION_DATA);
                    setErrors({});
                    setPreviewSubmitted(false);
                  }}
                >
                  Reset Preview Form
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
                  <Building2
                    className="h-4 w-4 text-[#1E3A8A]"
                    aria-hidden="true"
                  />
                  <h2 className="text-sm font-semibold text-[#0F172A]">
                    Company Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField
                    id="rec-company-name"
                    label="Company Name"
                    required
                    error={errors.companyName}
                  >
                    <TextInput
                      id="rec-company-name"
                      placeholder="Apex Systems Pvt. Ltd."
                      value={formData.companyName}
                      hasError={Boolean(errors.companyName)}
                      aria-describedby={
                        errors.companyName ? 'rec-company-name-error' : undefined
                      }
                      onChange={(e) =>
                        updateField('companyName', e.target.value)
                      }
                    />
                  </FormField>

                  <FormField
                    id="rec-website"
                    label="Company Website"
                    error={errors.website}
                  >
                    <TextInput
                      id="rec-website"
                      type="url"
                      placeholder="https://example.com"
                      value={formData.website}
                      hasError={Boolean(errors.website)}
                      aria-describedby={
                        errors.website ? 'rec-website-error' : undefined
                      }
                      onChange={(e) => updateField('website', e.target.value)}
                    />
                  </FormField>

                  <FormField
                    id="rec-industry"
                    label="Industry Sector"
                    required
                    error={errors.industry}
                  >
                    <SelectInput
                      id="rec-industry"
                      value={formData.industry}
                      hasError={Boolean(errors.industry)}
                      onChange={(e) => updateField('industry', e.target.value)}
                    >
                      <option value="">Select industry</option>
                      {INDUSTRY_OPTIONS.map((industry) => (
                        <option key={industry} value={industry}>
                          {industry}
                        </option>
                      ))}
                    </SelectInput>
                  </FormField>

                  <FormField
                    id="rec-hq"
                    label="Headquarters / Location"
                    required
                    error={errors.headquarters}
                  >
                    <TextInput
                      id="rec-hq"
                      placeholder="Bengaluru, India"
                      value={formData.headquarters}
                      hasError={Boolean(errors.headquarters)}
                      onChange={(e) =>
                        updateField('headquarters', e.target.value)
                      }
                    />
                  </FormField>
                </div>

                <FormField
                  id="rec-description"
                  label="Company Overview (Optional)"
                  helperText="Brief description for T&P review."
                >
                  <TextareaInput
                    id="rec-description"
                    placeholder="Software and cloud engineering organization recruiting for internship and full-time roles."
                    value={formData.companyDescription}
                    aria-describedby="rec-description-helper"
                    onChange={(e) =>
                      updateField('companyDescription', e.target.value)
                    }
                  />
                </FormField>
              </div>

              <div className="space-y-4">
                <div className="border-b border-[#E2E8F0] pb-2">
                  <h2 className="text-sm font-semibold text-[#0F172A]">
                    Recruiter / HR Contact Details (Kept Private from Students)
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField
                    id="rec-name"
                    label="Recruiter Full Name"
                    required
                    error={errors.recruiterName}
                  >
                    <TextInput
                      id="rec-name"
                      placeholder="Siddharth Menon"
                      value={formData.recruiterName}
                      hasError={Boolean(errors.recruiterName)}
                      onChange={(e) =>
                        updateField('recruiterName', e.target.value)
                      }
                    />
                  </FormField>

                  <FormField
                    id="rec-designation"
                    label="Designation"
                  >
                    <TextInput
                      id="rec-designation"
                      placeholder="University Recruiting Lead"
                      value={formData.designation}
                      onChange={(e) =>
                        updateField('designation', e.target.value)
                      }
                    />
                  </FormField>

                  <FormField
                    id="rec-email"
                    label="Official Work Email"
                    required
                    error={errors.officialEmail}
                  >
                    <TextInput
                      id="rec-email"
                      type="email"
                      placeholder="recruiting.hr@example.com"
                      value={formData.officialEmail}
                      hasError={Boolean(errors.officialEmail)}
                      aria-describedby={
                        errors.officialEmail ? 'rec-email-error' : undefined
                      }
                      onChange={(e) =>
                        updateField('officialEmail', e.target.value)
                      }
                    />
                  </FormField>

                  <FormField
                    id="rec-phone"
                    label="Official Contact Number"
                    required
                    error={errors.contactNumber}
                  >
                    <TextInput
                      id="rec-phone"
                      type="tel"
                      monospace
                      placeholder="+91 90000 00099"
                      value={formData.contactNumber}
                      hasError={Boolean(errors.contactNumber)}
                      onChange={(e) =>
                        updateField('contactNumber', e.target.value)
                      }
                    />
                  </FormField>
                </div>
              </div>

              <div className="flex justify-end border-t border-[#E2E8F0] pt-4">
                <Button
                  type="submit"
                  leftIcon={<Send className="h-4 w-4" aria-hidden="true" />}
                >
                  Preview Access Request
                </Button>
              </div>
            </form>
          )}
        </CardContent>

        {onNavigateLogin && (
          <CardFooter className="flex items-center justify-between gap-3">
            <span className="text-xs text-[#64748B]">
              Returning to sign-in preview?
            </span>
            <Button variant="ghost" size="sm" onClick={onNavigateLogin}>
              Back to Sign In
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
