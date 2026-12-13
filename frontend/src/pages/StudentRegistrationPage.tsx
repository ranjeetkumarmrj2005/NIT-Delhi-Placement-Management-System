import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Edit3,
  FileText,
  Lock,
  Upload,
} from 'lucide-react';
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
  INITIAL_STUDENT_REGISTRATION_DATA,
  type BinaryChoice,
  type StudentRegistrationData,
  type StudentRegistrationStep,
} from '../types/authRegistration';
import {
  validateStudentStep1,
  validateStudentStep2,
  validateStudentStep3,
  validateStudentStep4,
  type FieldErrors,
} from './registrationValidation';

export interface StudentRegistrationPageProps {
  /** Navigate back to the Login screen preview. */
  onNavigateLogin?: () => void;
  /** Optional initial values (primarily for automated tests; kept in React memory only). */
  initialValues?: Partial<StudentRegistrationData>;
  /** Optional initial step (primarily for automated tests). */
  initialStep?: StudentRegistrationStep;
}

const STEP_LABELS: { step: StudentRegistrationStep; title: string }[] = [
  { step: 1, title: 'Personal (10)' },
  { step: 2, title: 'Academic (8)' },
  { step: 3, title: 'Resume & File' },
  { step: 4, title: 'Review & Confirm' },
];

const BRANCH_OPTIONS = [
  'Computer Science & Engineering (CSE)',
  'Electronics & Communication Engineering (ECE)',
  'Electrical Engineering (EE)',
  'Mechanical Engineering (ME)',
  'Civil Engineering (CE)',
  'Artificial Intelligence & Data Science (AI & DS)',
];

const GENDER_OPTIONS = [
  'Female',
  'Male',
  'Non-binary',
  'Prefer not to say',
];

function formatBytes(bytes: number | null): string {
  if (bytes === null || bytes <= 0) {
    return '';
  }
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatBinaryChoice(value: BinaryChoice): string {
  if (value === 'yes') return 'Yes';
  if (value === 'no') return 'No';
  return 'Not specified';
}

/**
 * 4-step Student Placement Registration layout prototype covering the exact 20 confirmed fields
 * plus separate bonafide selection and Step 4 review. Keeps all form state in React memory only.
 */
export function StudentRegistrationPage({
  onNavigateLogin,
  initialValues,
  initialStep = 1,
}: StudentRegistrationPageProps) {
  const [step, setStep] = useState<StudentRegistrationStep>(initialStep);
  const [formData, setFormData] = useState<StudentRegistrationData>({
    ...INITIAL_STUDENT_REGISTRATION_DATA,
    ...initialValues,
  });
  const [errors, setErrors] = useState<
    FieldErrors<keyof StudentRegistrationData>
  >({});
  const [previewSubmitted, setPreviewSubmitted] = useState(false);

  function updateField<K extends keyof StudentRegistrationData>(
    key: K,
    value: StudentRegistrationData[K],
  ) {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function handleBonafideChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    setFormData((prev) => ({
      ...prev,
      bonafideFileName: file.name,
      bonafideFileSizeBytes: file.size,
      bonafideFileType: file.type,
    }));
    if (errors.bonafideFileName) {
      setErrors((prev) => ({ ...prev, bonafideFileName: undefined }));
    }
  }

  function handleNextStep() {
    if (step === 1) {
      const stepErrors = validateStudentStep1(formData);
      setErrors(stepErrors);
      if (Object.keys(stepErrors).length === 0) {
        setStep(2);
      }
      return;
    }

    if (step === 2) {
      const stepErrors = validateStudentStep2(formData);
      setErrors(stepErrors);
      if (Object.keys(stepErrors).length === 0) {
        setStep(3);
      }
      return;
    }

    if (step === 3) {
      const stepErrors = validateStudentStep3(formData);
      setErrors(stepErrors);
      if (Object.keys(stepErrors).length === 0) {
        setStep(4);
      }
    }
  }

  function handlePreviousStep() {
    setErrors({});
    if (step > 1) {
      setStep((prev) => (prev - 1) as StudentRegistrationStep);
    }
  }

  function handleJumpToStep(targetStep: StudentRegistrationStep) {
    setErrors({});
    setPreviewSubmitted(false);
    setStep(targetStep);
  }

  function handlePreviewSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const step1Errors = validateStudentStep1(formData);
    if (Object.keys(step1Errors).length > 0) {
      setErrors(step1Errors);
      setStep(1);
      return;
    }
    const step2Errors = validateStudentStep2(formData);
    if (Object.keys(step2Errors).length > 0) {
      setErrors(step2Errors);
      setStep(2);
      return;
    }
    const step3Errors = validateStudentStep3(formData);
    if (Object.keys(step3Errors).length > 0) {
      setErrors(step3Errors);
      setStep(3);
      return;
    }

    const step4Errors = validateStudentStep4(formData);
    setErrors(step4Errors);
    if (Object.keys(step4Errors).length > 0) {
      return;
    }

    setPreviewSubmitted(true);
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader
          title="Student Placement Registration"
          subtitle="Complete all 20 profile fields across 3 steps, attach your bonafide certificate, and review before submission."
          action={<StatusBadge tone="neutral">Frontend Prototype</StatusBadge>}
        />

        <CardContent className="space-y-6">
          <AlertBanner tone="warning" title="Important Profile Locking Notice">
            In the full system, once submitted, your student profile becomes{' '}
            <strong>read-only</strong> and corrections must go through authorized
            T&amp;P personnel. In this UI preview, data stays only in browser
            memory and is never uploaded or permanently locked.
          </AlertBanner>

          {/* Accessible 4-Step Progress Bar */}
          <nav aria-label="Registration steps">
            <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {STEP_LABELS.map((item) => {
                const isCurrent = step === item.step && !previewSubmitted;
                const isCompleted = step > item.step || previewSubmitted;

                return (
                  <li
                    key={item.step}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={[
                      'flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium',
                      isCurrent
                        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1E3A8A]'
                        : isCompleted
                          ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#166534]'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]',
                    ].join(' ')}
                  >
                    <span
                      className={[
                        'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold',
                        isCurrent
                          ? 'bg-[#2563EB] text-white'
                          : isCompleted
                            ? 'bg-[#15803D] text-white'
                            : 'bg-[#CBD5E1] text-[#0F172A]',
                      ].join(' ')}
                    >
                      {isCompleted ? '✓' : item.step}
                    </span>
                    <span className="truncate">{item.title}</span>
                  </li>
                );
              })}
            </ol>
          </nav>

          {errorCount > 0 && (
            <AlertBanner tone="error" title="Check Highlighted Fields">
              Fix the {errorCount} highlighted{' '}
              {errorCount === 1 ? 'field' : 'fields'} below before continuing.
            </AlertBanner>
          )}

          {previewSubmitted ? (
            <div className="space-y-4">
              <AlertBanner
                tone="info"
                title="Registration Preview Validated (Not Submitted to Server)"
              >
                All 20 fields and bonafide certificate selection passed client
                checks for preview. Real server submission, duplicate roll-number
                checks, private file storage, and permanent profile locking will
                be implemented in later stages.
              </AlertBanner>

              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm text-[#475569]">
                <p className="font-medium text-[#0F172A]">
                  Simulated Lock Summary (In-Memory Only)
                </p>
                <p className="mt-1">
                  Student: <span className="font-medium">{formData.fullName}</span>{' '}
                  (<span className="font-mono">{formData.rollNumber}</span>)
                </p>
                <p className="mt-0.5">
                  Academic snapshot: CGPA{' '}
                  <span className="font-mono">{formData.currentCgpa}</span> |
                  Active backlog: {formatBinaryChoice(formData.activeBacklog)}
                </p>
                <p className="mt-0.5">
                  Selected certificate:{' '}
                  <span className="font-mono">{formData.bonafideFileName}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  variant="secondary"
                  onClick={() => setPreviewSubmitted(false)}
                >
                  Back to Review Screen
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setFormData(INITIAL_STUDENT_REGISTRATION_DATA);
                    setErrors({});
                    setPreviewSubmitted(false);
                    setStep(1);
                  }}
                >
                  Reset Preview Form
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePreviewSubmit} noValidate className="space-y-6">
              {/* STEP 1: PERSONAL INFORMATION (10 FIELDS) */}
              {step === 1 && (
                <section aria-labelledby="step-1-heading" className="space-y-4">
                  <div>
                    <h2
                      id="step-1-heading"
                      className="text-base font-semibold text-[#0F172A]"
                    >
                      Step 1 of 4: Personal Information (10 Fields)
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Fields 1–10 identify you for your placement cohort.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField
                      id="reg-institutional-email"
                      label="1. Institutional Email Address"
                      required
                      error={errors.institutionalEmail}
                    >
                      <TextInput
                        id="reg-institutional-email"
                        type="email"
                        placeholder="riya.2024ece901@example.edu"
                        value={formData.institutionalEmail}
                        hasError={Boolean(errors.institutionalEmail)}
                        aria-describedby={
                          errors.institutionalEmail
                            ? 'reg-institutional-email-error'
                            : undefined
                        }
                        onChange={(e) =>
                          updateField('institutionalEmail', e.target.value)
                        }
                      />
                    </FormField>

                    <FormField
                      id="reg-personal-email"
                      label="2. Personal Email ID"
                      required
                      error={errors.personalEmail}
                    >
                      <TextInput
                        id="reg-personal-email"
                        type="email"
                        placeholder="riya.sharma.synth@example.com"
                        value={formData.personalEmail}
                        hasError={Boolean(errors.personalEmail)}
                        aria-describedby={
                          errors.personalEmail
                            ? 'reg-personal-email-error'
                            : undefined
                        }
                        onChange={(e) =>
                          updateField('personalEmail', e.target.value)
                        }
                      />
                    </FormField>

                    <FormField
                      id="reg-full-name"
                      label="3. Full Name"
                      required
                      error={errors.fullName}
                    >
                      <TextInput
                        id="reg-full-name"
                        placeholder="Riya Sharma"
                        value={formData.fullName}
                        hasError={Boolean(errors.fullName)}
                        onChange={(e) => updateField('fullName', e.target.value)}
                      />
                    </FormField>

                    <FormField
                      id="reg-roll-number"
                      label="4. Roll Number"
                      required
                      error={errors.rollNumber}
                    >
                      <TextInput
                        id="reg-roll-number"
                        monospace
                        placeholder="2024ECE901"
                        value={formData.rollNumber}
                        hasError={Boolean(errors.rollNumber)}
                        onChange={(e) =>
                          updateField('rollNumber', e.target.value)
                        }
                      />
                    </FormField>

                    <FormField
                      id="reg-branch"
                      label="5. Branch"
                      required
                      error={errors.branch}
                    >
                      <SelectInput
                        id="reg-branch"
                        value={formData.branch}
                        hasError={Boolean(errors.branch)}
                        onChange={(e) => updateField('branch', e.target.value)}
                      >
                        <option value="">Select branch</option>
                        {BRANCH_OPTIONS.map((branch) => (
                          <option key={branch} value={branch}>
                            {branch}
                          </option>
                        ))}
                      </SelectInput>
                    </FormField>

                    <FormField
                      id="reg-dob"
                      label="6. Date of Birth"
                      required
                      error={errors.dateOfBirth}
                    >
                      <TextInput
                        id="reg-dob"
                        type="date"
                        value={formData.dateOfBirth}
                        hasError={Boolean(errors.dateOfBirth)}
                        onChange={(e) =>
                          updateField('dateOfBirth', e.target.value)
                        }
                      />
                    </FormField>

                    <FormField
                      id="reg-gender"
                      label="7. Gender"
                      required
                      error={errors.gender}
                      helperText="Collected for record completeness; never used as eligibility criteria without explicit policy approval."
                    >
                      <SelectInput
                        id="reg-gender"
                        value={formData.gender}
                        hasError={Boolean(errors.gender)}
                        aria-describedby={
                          errors.gender
                            ? 'reg-gender-error'
                            : 'reg-gender-helper'
                        }
                        onChange={(e) => updateField('gender', e.target.value)}
                      >
                        <option value="">Select gender</option>
                        {GENDER_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </SelectInput>
                    </FormField>

                    <FormField
                      id="reg-contact-number"
                      label="8. Contact Number"
                      required
                      error={errors.contactNumber}
                    >
                      <TextInput
                        id="reg-contact-number"
                        type="tel"
                        monospace
                        placeholder="+91 90000 00001"
                        value={formData.contactNumber}
                        hasError={Boolean(errors.contactNumber)}
                        onChange={(e) =>
                          updateField('contactNumber', e.target.value)
                        }
                      />
                    </FormField>

                    <FormField
                      id="reg-nationality"
                      label="9. Nationality"
                      required
                      error={errors.nationality}
                    >
                      <TextInput
                        id="reg-nationality"
                        placeholder="Indian"
                        value={formData.nationality}
                        hasError={Boolean(errors.nationality)}
                        onChange={(e) =>
                          updateField('nationality', e.target.value)
                        }
                      />
                    </FormField>
                  </div>

                  <FormField
                    id="reg-permanent-address"
                    label="10. Permanent Address"
                    required
                    error={errors.permanentAddress}
                  >
                    <TextareaInput
                      id="reg-permanent-address"
                      placeholder="123 Synthetic Avenue, New Delhi 110001"
                      value={formData.permanentAddress}
                      hasError={Boolean(errors.permanentAddress)}
                      onChange={(e) =>
                        updateField('permanentAddress', e.target.value)
                      }
                    />
                  </FormField>
                </section>
              )}

              {/* STEP 2: ACADEMIC INFORMATION (8 FIELDS) */}
              {step === 2 && (
                <section aria-labelledby="step-2-heading" className="space-y-4">
                  <div>
                    <h2
                      id="step-2-heading"
                      className="text-base font-semibold text-[#0F172A]"
                    >
                      Step 2 of 4: Academic Information (8 Fields)
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Fields 11–18 record your cumulative CGPA, active backlog
                      status, and Class 10/12 academic background.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField
                      id="reg-cgpa"
                      label="11. Current CGPA (up to 4th Semester)"
                      required
                      error={errors.currentCgpa}
                      helperText="Scale 0.00–10.00; future semester updates are supported."
                    >
                      <TextInput
                        id="reg-cgpa"
                        type="number"
                        step="0.01"
                        min="0"
                        max="10"
                        monospace
                        placeholder="8.42"
                        value={formData.currentCgpa}
                        hasError={Boolean(errors.currentCgpa)}
                        aria-describedby={
                          errors.currentCgpa
                            ? 'reg-cgpa-error'
                            : 'reg-cgpa-helper'
                        }
                        onChange={(e) =>
                          updateField('currentCgpa', e.target.value)
                        }
                      />
                    </FormField>

                    <fieldset className="space-y-2">
                      <legend className="text-sm leading-5 font-medium text-[#0F172A]">
                        12. Active Backlog Status
                        <span className="ml-1 text-[#B91C1C]" aria-hidden="true">
                          *
                        </span>
                      </legend>
                      <div className="flex items-center gap-6 pt-1.5">
                        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#0F172A]">
                          <input
                            type="radio"
                            name="activeBacklog"
                            value="no"
                            checked={formData.activeBacklog === 'no'}
                            onChange={() => updateField('activeBacklog', 'no')}
                            className="h-4 w-4 text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                          />
                          No active backlogs
                        </label>
                        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#0F172A]">
                          <input
                            type="radio"
                            name="activeBacklog"
                            value="yes"
                            checked={formData.activeBacklog === 'yes'}
                            onChange={() => updateField('activeBacklog', 'yes')}
                            className="h-4 w-4 text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                          />
                          Yes
                        </label>
                      </div>
                      {errors.activeBacklog && (
                        <p role="alert" className="text-xs text-[#B91C1C]">
                          {errors.activeBacklog}
                        </p>
                      )}
                    </fieldset>

                    <FormField
                      id="reg-10th-year"
                      label="13. Class 10 Passing Year"
                      required
                      error={errors.class10PassingYear}
                    >
                      <TextInput
                        id="reg-10th-year"
                        type="number"
                        monospace
                        placeholder="2022"
                        value={formData.class10PassingYear}
                        hasError={Boolean(errors.class10PassingYear)}
                        onChange={(e) =>
                          updateField('class10PassingYear', e.target.value)
                        }
                      />
                    </FormField>

                    <FormField
                      id="reg-10th-score"
                      label="14. Class 10 Percentage / CGPA"
                      required
                      error={errors.class10Score}
                    >
                      <TextInput
                        id="reg-10th-score"
                        type="number"
                        step="0.01"
                        monospace
                        placeholder="93.4"
                        value={formData.class10Score}
                        hasError={Boolean(errors.class10Score)}
                        onChange={(e) =>
                          updateField('class10Score', e.target.value)
                        }
                      />
                    </FormField>

                    <FormField
                      id="reg-10th-board"
                      label="15. Class 10 Board"
                      required
                      error={errors.class10Board}
                    >
                      <TextInput
                        id="reg-10th-board"
                        placeholder="CBSE"
                        value={formData.class10Board}
                        hasError={Boolean(errors.class10Board)}
                        onChange={(e) =>
                          updateField('class10Board', e.target.value)
                        }
                      />
                    </FormField>

                    <FormField
                      id="reg-12th-year"
                      label="16. Class 12 Passing Year"
                      required
                      error={errors.class12PassingYear}
                    >
                      <TextInput
                        id="reg-12th-year"
                        type="number"
                        monospace
                        placeholder="2024"
                        value={formData.class12PassingYear}
                        hasError={Boolean(errors.class12PassingYear)}
                        aria-describedby={
                          errors.class12PassingYear
                            ? 'reg-12th-year-error'
                            : undefined
                        }
                        onChange={(e) =>
                          updateField('class12PassingYear', e.target.value)
                        }
                      />
                    </FormField>

                    <FormField
                      id="reg-12th-score"
                      label="17. Class 12 Percentage / CGPA"
                      required
                      error={errors.class12Score}
                    >
                      <TextInput
                        id="reg-12th-score"
                        type="number"
                        step="0.01"
                        monospace
                        placeholder="91.8"
                        value={formData.class12Score}
                        hasError={Boolean(errors.class12Score)}
                        onChange={(e) =>
                          updateField('class12Score', e.target.value)
                        }
                      />
                    </FormField>

                    <FormField
                      id="reg-12th-board"
                      label="18. Class 12 Board"
                      required
                      error={errors.class12Board}
                    >
                      <TextInput
                        id="reg-12th-board"
                        placeholder="CBSE"
                        value={formData.class12Board}
                        hasError={Boolean(errors.class12Board)}
                        onChange={(e) =>
                          updateField('class12Board', e.target.value)
                        }
                      />
                    </FormField>
                  </div>
                </section>
              )}

              {/* STEP 3: ADDITIONAL FIELDS (2) + SEPARATE BONAFIDE CERTIFICATE */}
              {step === 3 && (
                <section aria-labelledby="step-3-heading" className="space-y-5">
                  <div>
                    <h2
                      id="step-3-heading"
                      className="text-base font-semibold text-[#0F172A]"
                    >
                      Step 3 of 4: Additional Information (2 Fields) &amp;
                      Bonafide Certificate
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Fields 19–20 plus your separate bonafide certificate
                      attachment for academic verification.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField
                      id="reg-resume-link"
                      label="19. Resume Link"
                      required
                      error={errors.resumeLink}
                      helperText="Direct shareable URL (http:// or https://)."
                    >
                      <TextInput
                        id="reg-resume-link"
                        type="url"
                        placeholder="https://example.com/resume/2024ece901"
                        value={formData.resumeLink}
                        hasError={Boolean(errors.resumeLink)}
                        aria-describedby={
                          errors.resumeLink
                            ? 'reg-resume-link-error'
                            : 'reg-resume-link-helper'
                        }
                        onChange={(e) =>
                          updateField('resumeLink', e.target.value)
                        }
                      />
                    </FormField>

                    <fieldset className="space-y-2">
                      <legend className="text-sm leading-5 font-medium text-[#0F172A]">
                        20. PwD Status
                        <span className="ml-1 text-[#B91C1C]" aria-hidden="true">
                          *
                        </span>
                      </legend>
                      <div className="flex items-center gap-6 pt-1.5">
                        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#0F172A]">
                          <input
                            type="radio"
                            name="isPwd"
                            value="no"
                            checked={formData.isPwd === 'no'}
                            onChange={() => updateField('isPwd', 'no')}
                            className="h-4 w-4 text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                          />
                          No
                        </label>
                        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#0F172A]">
                          <input
                            type="radio"
                            name="isPwd"
                            value="yes"
                            checked={formData.isPwd === 'yes'}
                            onChange={() => updateField('isPwd', 'yes')}
                            className="h-4 w-4 text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                          />
                          Yes
                        </label>
                      </div>
                      <p className="text-xs text-[#64748B]">
                        Sensitive status; never used as drive eligibility
                        criteria without explicit institutional policy approval.
                      </p>
                      {errors.isPwd && (
                        <p role="alert" className="text-xs text-[#B91C1C]">
                          {errors.isPwd}
                        </p>
                      )}
                    </fieldset>
                  </div>

                  {/* Separate Required Upload Slot */}
                  <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Upload
                          className="h-4 w-4 text-[#1E3A8A]"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-semibold text-[#0F172A]">
                          Bonafide Certificate Attachment (Required)
                        </span>
                      </div>
                      <StatusBadge tone="neutral">Private Evidence</StatusBadge>
                    </div>

                    <p className="text-xs leading-5 text-[#475569]">
                      Used by authorized coordinators to verify your current CGPA
                      and active backlog status. Real private file upload and
                      issuer rules will be activated in the backend registration
                      stage.
                    </p>

                    <FormField
                      id="reg-bonafide-file"
                      label="Select Bonafide Certificate File (PDF, JPG, or PNG)"
                      required
                      error={errors.bonafideFileName}
                    >
                      <input
                        id="reg-bonafide-file"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        aria-invalid={Boolean(errors.bonafideFileName) || undefined}
                        aria-describedby={
                          errors.bonafideFileName
                            ? 'reg-bonafide-file-error'
                            : undefined
                        }
                        onChange={handleBonafideChange}
                        className="block w-full cursor-pointer rounded-lg border border-[#CBD5E1] bg-white p-2 text-xs text-[#0F172A] file:mr-3 file:rounded-md file:border-0 file:bg-[#EFF6FF] file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-[#1E3A8A] hover:file:bg-[#DBEAFE] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                      />
                    </FormField>

                    {formData.bonafideFileName && (
                      <div className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#0F172A]">
                        <FileText
                          className="h-4 w-4 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span className="truncate font-mono">
                          {formData.bonafideFileName}
                        </span>
                        {formData.bonafideFileSizeBytes !== null && (
                          <span className="shrink-0 text-[#64748B]">
                            ({formatBytes(formData.bonafideFileSizeBytes)})
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* STEP 4: REVIEW & CONFIRM BEFORE PROFILE LOCK */}
              {step === 4 && (
                <section aria-labelledby="step-4-heading" className="space-y-5">
                  <div>
                    <h2
                      id="step-4-heading"
                      className="text-base font-semibold text-[#0F172A]"
                    >
                      Step 4 of 4: Review &amp; Confirm Before Submission
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Verify all 20 entered fields and your attached bonafide
                      file. Real server submission and permanent profile locking
                      will be implemented in later stages.
                    </p>
                  </div>

                  {/* Summary Block 1 */}
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#0F172A]">
                        Personal Information (10 Fields)
                      </h3>
                      <Button
                        size="sm"
                        variant="ghost"
                        leftIcon={<Edit3 className="h-3.5 w-3.5" aria-hidden="true" />}
                        onClick={() => handleJumpToStep(1)}
                      >
                        Edit Personal
                      </Button>
                    </div>
                    <dl className="grid grid-cols-1 gap-x-4 gap-y-2 text-xs sm:grid-cols-2">
                      <div>
                        <dt className="text-[#64748B]">Institutional Email</dt>
                        <dd className="font-medium text-[#0F172A]">
                          {formData.institutionalEmail}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#64748B]">Personal Email</dt>
                        <dd className="font-medium text-[#0F172A]">
                          {formData.personalEmail}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#64748B]">Full Name</dt>
                        <dd className="font-medium text-[#0F172A]">
                          {formData.fullName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#64748B]">Roll Number</dt>
                        <dd className="font-mono font-medium text-[#0F172A]">
                          {formData.rollNumber}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#64748B]">Branch</dt>
                        <dd className="font-medium text-[#0F172A]">
                          {formData.branch}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#64748B]">Date of Birth &amp; Gender</dt>
                        <dd className="font-medium text-[#0F172A]">
                          {formData.dateOfBirth} • {formData.gender}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#64748B]">Contact &amp; Nationality</dt>
                        <dd className="font-medium text-[#0F172A]">
                          {formData.contactNumber} • {formData.nationality}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#64748B]">Permanent Address</dt>
                        <dd className="font-medium text-[#0F172A]">
                          {formData.permanentAddress}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Summary Block 2 */}
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#0F172A]">
                        Academic Information (8 Fields)
                      </h3>
                      <Button
                        size="sm"
                        variant="ghost"
                        leftIcon={<Edit3 className="h-3.5 w-3.5" aria-hidden="true" />}
                        onClick={() => handleJumpToStep(2)}
                      >
                        Edit Academic
                      </Button>
                    </div>
                    <dl className="grid grid-cols-1 gap-x-4 gap-y-2 text-xs sm:grid-cols-2">
                      <div>
                        <dt className="text-[#64748B]">Current CGPA</dt>
                        <dd className="font-mono font-medium text-[#0F172A]">
                          {formData.currentCgpa}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#64748B]">Active Backlog</dt>
                        <dd className="font-medium text-[#0F172A]">
                          {formatBinaryChoice(formData.activeBacklog)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#64748B]">Class 10 Details</dt>
                        <dd className="font-medium text-[#0F172A]">
                          {formData.class10Board} ({formData.class10PassingYear})
                          — {formData.class10Score}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#64748B]">Class 12 Details</dt>
                        <dd className="font-medium text-[#0F172A]">
                          {formData.class12Board} ({formData.class12PassingYear})
                          — {formData.class12Score}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Summary Block 3 */}
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#0F172A]">
                        Additional Info (2 Fields) &amp; Bonafide Certificate
                      </h3>
                      <Button
                        size="sm"
                        variant="ghost"
                        leftIcon={<Edit3 className="h-3.5 w-3.5" aria-hidden="true" />}
                        onClick={() => handleJumpToStep(3)}
                      >
                        Edit Documents
                      </Button>
                    </div>
                    <dl className="grid grid-cols-1 gap-x-4 gap-y-2 text-xs sm:grid-cols-2">
                      <div>
                        <dt className="text-[#64748B]">Resume Link</dt>
                        <dd className="truncate font-medium text-[#0F172A]">
                          {formData.resumeLink}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#64748B]">PwD Status</dt>
                        <dd className="font-medium text-[#0F172A]">
                          {formatBinaryChoice(formData.isPwd)}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-[#64748B]">Bonafide Certificate</dt>
                        <dd className="font-mono font-medium text-[#0F172A]">
                          {formData.bonafideFileName}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="rounded-lg border border-[#CBD5E1] bg-white p-4 space-y-2">
                    <label
                      htmlFor="reg-confirm-accurate"
                      className="flex cursor-pointer items-start gap-2.5 text-sm text-[#0F172A]"
                    >
                      <input
                        id="reg-confirm-accurate"
                        type="checkbox"
                        checked={formData.confirmedAccurate}
                        onChange={(e) =>
                          updateField('confirmedAccurate', e.target.checked)
                        }
                        className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                      />
                      <span>
                        I confirm that all 20 profile fields and the selected
                        bonafide certificate are accurate. I understand that in
                        the live system, submitting locks this profile read-only
                        pending T&amp;P verification.
                      </span>
                    </label>
                    {errors.confirmedAccurate && (
                      <p role="alert" className="text-xs text-[#B91C1C]">
                        {errors.confirmedAccurate}
                      </p>
                    )}
                  </div>
                </section>
              )}

              {/* Step Navigation Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  {step > 1 && (
                    <Button
                      variant="secondary"
                      onClick={handlePreviousStep}
                      leftIcon={
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      }
                    >
                      Back
                    </Button>
                  )}
                </div>

                <div>
                  {step < 4 ? (
                    <Button
                      variant="primary"
                      onClick={handleNextStep}
                      leftIcon={
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      }
                    >
                      {step === 1
                        ? 'Next: Academic Info'
                        : step === 2
                          ? 'Next: Resume & Certificate'
                          : 'Next: Review & Confirm'}
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      variant="primary"
                      leftIcon={
                        formData.confirmedAccurate ? (
                          <Lock className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        )
                      }
                    >
                      Preview Submit &amp; Lock
                    </Button>
                  )}
                </div>
              </div>
            </form>
          )}
        </CardContent>

        {onNavigateLogin && (
          <CardFooter className="flex items-center justify-between gap-3">
            <span className="text-xs text-[#64748B]">
              Already have an account?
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
