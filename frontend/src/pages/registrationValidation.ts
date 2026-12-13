import type {
  RecruiterRegistrationData,
  StudentRegistrationData,
} from '../types/authRegistration';

export type FieldErrors<T extends string = string> = Partial<Record<T, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_BONAFIDE_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function hasAllowedDocumentExtension(fileName: string): boolean {
  const lower = fileName.trim().toLowerCase();
  return ALLOWED_BONAFIDE_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

export interface LoginFormValues {
  email: string;
  password: string;
}

export function validateLoginForm(
  values: LoginFormValues,
): FieldErrors<'email' | 'password'> {
  const errors: FieldErrors<'email' | 'password'> = {};
  if (!values.email.trim()) {
    errors.email = 'Enter your email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Enter your password.';
  }
  return errors;
}

/**
 * Validates Step 1 (10 Personal fields).
 * Exact field optionality/scale policy (Q18) remains pending institutional confirmation.
 */
export function validateStudentStep1(
  data: StudentRegistrationData,
): FieldErrors<keyof StudentRegistrationData> {
  const errors: FieldErrors<keyof StudentRegistrationData> = {};

  if (!data.institutionalEmail.trim()) {
    errors.institutionalEmail = 'Institutional email is required.';
  } else if (!EMAIL_REGEX.test(data.institutionalEmail.trim())) {
    errors.institutionalEmail = 'Enter a valid institutional email address.';
  }

  if (!data.personalEmail.trim()) {
    errors.personalEmail = 'Personal email is required.';
  } else if (!EMAIL_REGEX.test(data.personalEmail.trim())) {
    errors.personalEmail = 'Enter a valid personal email address.';
  }

  if (!data.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }
  if (!data.rollNumber.trim()) {
    errors.rollNumber = 'Roll number is required.';
  }
  if (!data.branch.trim()) {
    errors.branch = 'Select your academic branch.';
  }
  if (!data.dateOfBirth.trim()) {
    errors.dateOfBirth = 'Date of birth is required.';
  }
  if (!data.gender.trim()) {
    errors.gender = 'Select gender.';
  }
  if (!data.contactNumber.trim()) {
    errors.contactNumber = 'Contact number is required.';
  }
  if (!data.nationality.trim()) {
    errors.nationality = 'Nationality is required.';
  }
  if (!data.permanentAddress.trim()) {
    errors.permanentAddress = 'Permanent address is required.';
  }

  return errors;
}

/**
 * Validates Step 2 (8 Academic fields).
 */
export function validateStudentStep2(
  data: StudentRegistrationData,
): FieldErrors<keyof StudentRegistrationData> {
  const errors: FieldErrors<keyof StudentRegistrationData> = {};

  const cgpaText = data.currentCgpa.trim();
  const cgpa = Number(cgpaText);
  if (!cgpaText) {
    errors.currentCgpa = 'Current CGPA is required.';
  } else if (Number.isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
    errors.currentCgpa = 'Enter a CGPA between 0.00 and 10.00.';
  }

  if (data.activeBacklog !== 'yes' && data.activeBacklog !== 'no') {
    errors.activeBacklog = 'Select active backlog status.';
  }

  const year10 = Number(data.class10PassingYear.trim());
  if (!data.class10PassingYear.trim()) {
    errors.class10PassingYear = 'Class 10 passing year is required.';
  } else if (!Number.isInteger(year10) || year10 < 1995 || year10 > 2035) {
    errors.class10PassingYear = 'Enter a valid 4-digit passing year.';
  }

  const score10 = Number(data.class10Score.trim());
  if (!data.class10Score.trim()) {
    errors.class10Score = 'Class 10 percentage or CGPA is required.';
  } else if (Number.isNaN(score10) || score10 <= 0 || score10 > 100) {
    errors.class10Score = 'Enter a score between 0 and 100.';
  }

  if (!data.class10Board.trim()) {
    errors.class10Board = 'Class 10 board is required.';
  }

  const year12 = Number(data.class12PassingYear.trim());
  if (!data.class12PassingYear.trim()) {
    errors.class12PassingYear = 'Class 12 passing year is required.';
  } else if (!Number.isInteger(year12) || year12 < 1995 || year12 > 2035) {
    errors.class12PassingYear = 'Enter a valid 4-digit passing year.';
  } else if (!errors.class10PassingYear && year12 < year10) {
    errors.class12PassingYear =
      'Class 12 passing year cannot be earlier than Class 10 passing year.';
  }

  const score12 = Number(data.class12Score.trim());
  if (!data.class12Score.trim()) {
    errors.class12Score = 'Class 12 percentage or CGPA is required.';
  } else if (Number.isNaN(score12) || score12 <= 0 || score12 > 100) {
    errors.class12Score = 'Enter a score between 0 and 100.';
  }

  if (!data.class12Board.trim()) {
    errors.class12Board = 'Class 12 board is required.';
  }

  return errors;
}

/**
 * Validates Step 3 (2 Additional fields + separate bonafide file selection).
 * Exact accepted bonafide formats/size limits (Q21) stay configurable for later stages.
 */
export function validateStudentStep3(
  data: StudentRegistrationData,
): FieldErrors<keyof StudentRegistrationData> {
  const errors: FieldErrors<keyof StudentRegistrationData> = {};

  if (!data.resumeLink.trim()) {
    errors.resumeLink = 'Resume link is required.';
  } else if (!isValidHttpUrl(data.resumeLink)) {
    errors.resumeLink = 'Enter a valid URL starting with http:// or https://.';
  }

  if (data.isPwd !== 'yes' && data.isPwd !== 'no') {
    errors.isPwd = 'Select PwD status.';
  }

  if (!data.bonafideFileName.trim()) {
    errors.bonafideFileName = 'Select your bonafide certificate file.';
  } else if (!hasAllowedDocumentExtension(data.bonafideFileName)) {
    errors.bonafideFileName =
      'Select a PDF, JPG, or PNG file for this prototype.';
  }

  return errors;
}

export function validateStudentStep4(
  data: StudentRegistrationData,
): FieldErrors<keyof StudentRegistrationData> {
  const errors: FieldErrors<keyof StudentRegistrationData> = {};
  if (!data.confirmedAccurate) {
    errors.confirmedAccurate =
      'Confirm that your entered information is accurate before running the submission preview.';
  }
  return errors;
}

export function validateRecruiterRegistration(
  data: RecruiterRegistrationData,
): FieldErrors<keyof RecruiterRegistrationData> {
  const errors: FieldErrors<keyof RecruiterRegistrationData> = {};

  if (!data.companyName.trim()) {
    errors.companyName = 'Company name is required.';
  }
  if (data.website.trim() && !isValidHttpUrl(data.website)) {
    errors.website = 'Enter a valid website URL (http:// or https://).';
  }
  if (!data.industry.trim()) {
    errors.industry = 'Industry sector is required.';
  }
  if (!data.headquarters.trim()) {
    errors.headquarters = 'Headquarters location is required.';
  }
  if (!data.recruiterName.trim()) {
    errors.recruiterName = 'Primary contact name is required.';
  }
  if (!data.officialEmail.trim()) {
    errors.officialEmail = 'Official recruiter email is required.';
  } else if (!EMAIL_REGEX.test(data.officialEmail.trim())) {
    errors.officialEmail = 'Enter a valid official email address.';
  }
  if (!data.contactNumber.trim()) {
    errors.contactNumber = 'Contact phone number is required.';
  }

  return errors;
}
