/**
 * Stage 1 Task 1.5 frontend prototype view types for login and registration flows.
 * Kept strictly in React memory; zero persistence or real auth sessions.
 */
export type AuthScreenView =
  | 'login'
  | 'student-registration'
  | 'recruiter-registration';

export type BinaryChoice = '' | 'no' | 'yes';

export type StudentRegistrationStep = 1 | 2 | 3 | 4;

/**
 * Exact 20 confirmed student registration fields (§1.4) plus separate bonafide metadata
 * and Step 4 confirmation checkbox.
 */
export interface StudentRegistrationData {
  // Step 1: Personal Information (10 fields)
  institutionalEmail: string;
  personalEmail: string;
  fullName: string;
  rollNumber: string;
  branch: string;
  dateOfBirth: string;
  gender: string;
  contactNumber: string;
  nationality: string;
  permanentAddress: string;

  // Step 2: Academic Information (8 fields)
  currentCgpa: string;
  activeBacklog: BinaryChoice;
  class10PassingYear: string;
  class10Score: string;
  class10Board: string;
  class12PassingYear: string;
  class12Score: string;
  class12Board: string;

  // Step 3: Additional Information (2 fields) + Separate Bonafide File Metadata
  resumeLink: string;
  isPwd: BinaryChoice;
  bonafideFileName: string;
  bonafideFileSizeBytes: number | null;
  bonafideFileType: string;

  // Step 4: Review & Confirm
  confirmedAccurate: boolean;
}

export const INITIAL_STUDENT_REGISTRATION_DATA: StudentRegistrationData = {
  institutionalEmail: '',
  personalEmail: '',
  fullName: '',
  rollNumber: '',
  branch: '',
  dateOfBirth: '',
  gender: '',
  contactNumber: '',
  nationality: '',
  permanentAddress: '',
  currentCgpa: '',
  activeBacklog: '',
  class10PassingYear: '',
  class10Score: '',
  class10Board: '',
  class12PassingYear: '',
  class12Score: '',
  class12Board: '',
  resumeLink: '',
  isPwd: '',
  bonafideFileName: '',
  bonafideFileSizeBytes: null,
  bonafideFileType: '',
  confirmedAccurate: false,
};

export interface RecruiterRegistrationData {
  companyName: string;
  website: string;
  industry: string;
  headquarters: string;
  companyDescription: string;
  recruiterName: string;
  officialEmail: string;
  contactNumber: string;
  designation: string;
}

export const INITIAL_RECRUITER_REGISTRATION_DATA: RecruiterRegistrationData = {
  companyName: '',
  website: '',
  industry: '',
  headquarters: '',
  companyDescription: '',
  recruiterName: '',
  officialEmail: '',
  contactNumber: '',
  designation: '',
};
