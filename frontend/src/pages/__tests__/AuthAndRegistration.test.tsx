import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App, { SignedOutWorkspace } from '../../App';
import { AuthLayout } from '../../layouts';
import { LoginPage } from '../LoginPage';
import { RecruiterRegistrationPage } from '../RecruiterRegistrationPage';
import { StudentRegistrationPage } from '../StudentRegistrationPage';

function fillStep1ValidValues() {
  fireEvent.change(screen.getByLabelText(/1\. Institutional Email Address/i), {
    target: { value: 'riya.2024ece901@example.edu' },
  });
  fireEvent.change(screen.getByLabelText(/2\. Personal Email ID/i), {
    target: { value: 'riya.sharma.synth@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/3\. Full Name/i), {
    target: { value: 'Riya Sharma' },
  });
  fireEvent.change(screen.getByLabelText(/4\. Roll Number/i), {
    target: { value: '2024ECE901' },
  });
  fireEvent.change(screen.getByLabelText(/5\. Branch/i), {
    target: { value: 'Electronics & Communication Engineering (ECE)' },
  });
  fireEvent.change(screen.getByLabelText(/6\. Date of Birth/i), {
    target: { value: '2005-04-12' },
  });
  fireEvent.change(screen.getByLabelText(/7\. Gender/i), {
    target: { value: 'Female' },
  });
  fireEvent.change(screen.getByLabelText(/8\. Contact Number/i), {
    target: { value: '+91 90000 00001' },
  });
  fireEvent.change(screen.getByLabelText(/9\. Nationality/i), {
    target: { value: 'Indian' },
  });
  fireEvent.change(screen.getByLabelText(/10\. Permanent Address/i), {
    target: { value: '123 Synthetic Street, New Delhi 110001' },
  });
}

function fillStep2ValidValues() {
  fireEvent.change(screen.getByLabelText(/11\. Current CGPA/i), {
    target: { value: '8.42' },
  });
  fireEvent.click(screen.getByLabelText('No active backlogs'));
  fireEvent.change(screen.getByLabelText(/13\. Class 10 Passing Year/i), {
    target: { value: '2022' },
  });
  fireEvent.change(screen.getByLabelText(/14\. Class 10 Percentage/i), {
    target: { value: '93.4' },
  });
  fireEvent.change(screen.getByLabelText(/15\. Class 10 Board/i), {
    target: { value: 'CBSE' },
  });
  fireEvent.change(screen.getByLabelText(/16\. Class 12 Passing Year/i), {
    target: { value: '2024' },
  });
  fireEvent.change(screen.getByLabelText(/17\. Class 12 Percentage/i), {
    target: { value: '91.8' },
  });
  fireEvent.change(screen.getByLabelText(/18\. Class 12 Board/i), {
    target: { value: 'CBSE' },
  });
}

function fillStep3ValidValues() {
  fireEvent.change(screen.getByLabelText(/19\. Resume Link/i), {
    target: { value: 'https://example.com/resume/2024ece901' },
  });
  fireEvent.click(screen.getByLabelText('No'));

  const fileInput = screen.getByLabelText(
    /Select Bonafide Certificate File/i,
  ) as HTMLInputElement;
  const pdfFile = new File(['synthetic-bonafide-content'], 'bonafide_901.pdf', {
    type: 'application/pdf',
  });
  fireEvent.change(fileInput, { target: { files: [pdfFile] } });
}

function completeSteps1To3AndReachReview() {
  fillStep1ValidValues();
  fireEvent.click(screen.getByRole('button', { name: 'Next: Academic Info' }));
  fillStep2ValidValues();
  fireEvent.click(
    screen.getByRole('button', { name: 'Next: Resume & Certificate' }),
  );
  fillStep3ValidValues();
  fireEvent.click(
    screen.getByRole('button', { name: 'Next: Review & Confirm' }),
  );
}

describe('Stage 1 Task 1.5 Login and Registration Layouts', () => {
  it('validates empty and malformed emails, toggles password visibility, and avoids misleading auth success on LoginPage', () => {
    const onStudent = vi.fn();
    const onRecruiter = vi.fn();
    const storageSpy = vi.spyOn(Storage.prototype, 'setItem');

    render(
      <AuthLayout>
        <LoginPage
          onNavigateStudentRegistration={onStudent}
          onNavigateRecruiterRegistration={onRecruiter}
        />
      </AuthLayout>,
    );

    expect(
      screen.getByRole('button', {
        name: 'Continue with Institutional Account',
      }),
    ).toBeDisabled();

    // Empty submit triggers required field errors
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument();
    expect(screen.getByText('Enter your password.')).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    expect(screen.getByLabelText(/Email Address/i)).toHaveAttribute(
      'aria-describedby',
      'login-email-error',
    );

    // Malformed email shows format validation error
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'not-an-email' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));
    expect(
      screen.getByText('Enter a valid email address.'),
    ).toBeInTheDocument();

    // Password visibility toggle
    const passwordInput = screen.getByLabelText(/^Password/i);
    const toggleBtn = screen.getByRole('button', { name: 'Show password' });
    expect(passwordInput).toHaveAttribute('type', 'password');
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(toggleBtn);
    expect(passwordInput).toHaveAttribute('type', 'text');
    expect(
      screen.getByRole('button', { name: 'Hide password' }),
    ).toHaveAttribute('aria-pressed', 'true');

    // Forgot password note
    fireEvent.click(screen.getByRole('button', { name: 'Forgot password?' }));
    expect(
      screen.getByText('Password Recovery Pending Setup'),
    ).toBeInTheDocument();

    // Valid prototype submission shows explicit non-session banner
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'riya.2024ece901@example.edu' },
    });
    fireEvent.change(passwordInput, { target: { value: 'SyntheticPass!1' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));

    expect(
      screen.getByText('Form Inputs Validated (No Session Created)'),
    ).toBeInTheDocument();
    expect(storageSpy).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Student Registration' }));
    expect(onStudent).toHaveBeenCalledTimes(1);
    fireEvent.click(
      screen.getByRole('button', { name: 'Recruiter Access Request (Optional)' }),
    );
    expect(onRecruiter).toHaveBeenCalledTimes(1);

    expect(screen.queryByText(/\bQ\d{2}\b/)).not.toBeInTheDocument();
    storageSpy.mockRestore();
  });

  it('renders generic invalid-credentials and deactivated banners cleanly on LoginPage', () => {
    const { rerender } = render(
      <LoginPage simulatedAuthState="invalid-credentials" />,
    );
    expect(screen.getByText('Sign-In Failed')).toBeInTheDocument();
    expect(
      screen.getByText(/Invalid credentials or account inactive/i),
    ).toBeInTheDocument();

    rerender(<LoginPage simulatedAuthState="deactivated" />);
    expect(screen.getByText('Account Inactive')).toBeInTheDocument();
  });

  it('blocks invalid Student Step 1–3 inputs with accessible aria-invalid and aria-describedby error announcements', () => {
    render(<StudentRegistrationPage />);

    // Step 1 empty validation
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Academic Info' }),
    );
    expect(screen.getByText('Check Highlighted Fields')).toBeInTheDocument();
    expect(
      screen.getByText('Institutional email is required.'),
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(/1\. Institutional Email Address/i),
    ).toHaveAttribute('aria-describedby', 'reg-institutional-email-error');

    // Step 2 invalid CGPA & passing-year order
    fillStep1ValidValues();
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Academic Info' }),
    );
    fireEvent.change(screen.getByLabelText(/11\. Current CGPA/i), {
      target: { value: '12.5' },
    });
    fireEvent.change(screen.getByLabelText(/13\. Class 10 Passing Year/i), {
      target: { value: '2022' },
    });
    fireEvent.change(screen.getByLabelText(/16\. Class 12 Passing Year/i), {
      target: { value: '2020' },
    });
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Resume & Certificate' }),
    );
    expect(
      screen.getByText('Enter a CGPA between 0.00 and 10.00.'),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Class 12 passing year cannot be earlier than Class 10 passing year.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/11\. Current CGPA/i)).toHaveAttribute(
      'aria-describedby',
      'reg-cgpa-error',
    );

    // Step 3 invalid resume URL & disallowed .exe certificate
    fillStep2ValidValues();
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Resume & Certificate' }),
    );
    fireEvent.change(screen.getByLabelText(/19\. Resume Link/i), {
      target: { value: 'ftp://invalid-link' },
    });
    const fileInput = screen.getByLabelText(/Select Bonafide Certificate File/i);
    const badFile = new File(['bad'], 'script.exe', {
      type: 'application/octet-stream',
    });
    fireEvent.change(fileInput, { target: { files: [badFile] } });
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Review & Confirm' }),
    );
    expect(
      screen.getByText('Enter a valid URL starting with http:// or https://.'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Select a PDF, JPG, or PNG file for this prototype.'),
    ).toBeInTheDocument();
    expect(fileInput).toHaveAttribute(
      'aria-describedby',
      'reg-bonafide-file-error',
    );
  });

  it('advances cleanly through Steps 1 to 4 across all 20 fields + bonafide file while updating aria-current="step"', () => {
    render(<StudentRegistrationPage />);

    const step1Pill = screen.getByText('Personal (10)').closest('li');
    expect(step1Pill).toHaveAttribute('aria-current', 'step');

    fillStep1ValidValues();
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Academic Info' }),
    );
    expect(screen.getByText('Academic (8)').closest('li')).toHaveAttribute(
      'aria-current',
      'step',
    );

    fillStep2ValidValues();
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Resume & Certificate' }),
    );
    expect(screen.getByText('Resume & File').closest('li')).toHaveAttribute(
      'aria-current',
      'step',
    );

    fillStep3ValidValues();
    expect(screen.getByText('bonafide_901.pdf')).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Review & Confirm' }),
    );
    expect(screen.getByText('Review & Confirm').closest('li')).toHaveAttribute(
      'aria-current',
      'step',
    );

    expect(screen.getByText('2024ECE901')).toBeInTheDocument();
    expect(screen.getByText('8.42')).toBeInTheDocument();
    expect(
      screen.getByText('https://example.com/resume/2024ece901'),
    ).toBeInTheDocument();
    expect(screen.getByText('bonafide_901.pdf')).toBeInTheDocument();
  });

  it('preserves entered values across Back navigation and Step 4 Edit Personal, Edit Academic, and Edit Documents jumps', () => {
    render(<StudentRegistrationPage />);
    completeSteps1To3AndReachReview();

    // Edit Personal -> Step 1 preserves values
    fireEvent.click(screen.getByRole('button', { name: 'Edit Personal' }));
    expect(screen.getByLabelText(/3\. Full Name/i)).toHaveValue('Riya Sharma');
    expect(screen.getByLabelText(/4\. Roll Number/i)).toHaveValue('2024ECE901');
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Academic Info' }),
    );

    // Back from Step 2 -> Step 1 preserves values
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByLabelText(/3\. Full Name/i)).toHaveValue('Riya Sharma');
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Academic Info' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Resume & Certificate' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Review & Confirm' }),
    );

    // Edit Academic -> Step 2 preserves numeric/radio values
    fireEvent.click(screen.getByRole('button', { name: 'Edit Academic' }));
    expect(screen.getByLabelText(/11\. Current CGPA/i)).toHaveValue(8.42);
    expect(screen.getByLabelText('No active backlogs')).toBeChecked();
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Resume & Certificate' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Next: Review & Confirm' }),
    );

    // Edit Documents -> Step 3 preserves resume URL, PwD radio, and bonafide filename
    fireEvent.click(screen.getByRole('button', { name: 'Edit Documents' }));
    expect(screen.getByLabelText(/19\. Resume Link/i)).toHaveValue(
      'https://example.com/resume/2024ece901',
    );
    expect(screen.getByLabelText('No')).toBeChecked();
    expect(screen.getByText('bonafide_901.pdf')).toBeInTheDocument();
  });

  it('requires Step 4 confirmation, explains simulated lock vs later backend locking, and avoids persistence or logs', () => {
    const storageSpy = vi.spyOn(Storage.prototype, 'setItem');
    const logSpy = vi.spyOn(console, 'log');

    render(<StudentRegistrationPage />);
    completeSteps1To3AndReachReview();

    expect(
      screen.getByText(
        /Real server submission and permanent profile locking will be implemented in later stages/i,
      ),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Preview Submit & Lock' }),
    );
    expect(
      screen.getByText(/Confirm that your entered information is accurate/i),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByLabelText(/I confirm that all 20 profile fields/i),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Preview Submit & Lock' }),
    );
    expect(
      screen.getByText(
        'Registration Preview Validated (Not Submitted to Server)',
      ),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Back to Review Screen' }),
    );
    expect(screen.getByText('Riya Sharma')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Preview Submit & Lock' }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Reset Preview Form' }));
    expect(screen.getByLabelText(/3\. Full Name/i)).toHaveValue('');

    expect(storageSpy).not.toHaveBeenCalled();
    expect(logSpy).not.toHaveBeenCalled();
    expect(screen.queryByText(/\bQ\d{2}\b/)).not.toBeInTheDocument();
    storageSpy.mockRestore();
    logSpy.mockRestore();
  });

  it('validates optional RecruiterRegistrationPage fields and URL, shows approval notice, and supports Edit and Reset', () => {
    render(<RecruiterRegistrationPage />);

    expect(
      screen.getByText('Optional Portal — Subject to Institutional Approval'),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Company Website/i), {
      target: { value: 'not-a-valid-url' },
    });
    fireEvent.click(
      screen.getByRole('button', { name: 'Preview Access Request' }),
    );
    expect(screen.getByText('Company name is required.')).toBeInTheDocument();
    expect(
      screen.getByText('Enter a valid website URL (http:// or https://).'),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Company Name/i)).toHaveAttribute(
      'aria-describedby',
      'rec-company-name-error',
    );

    fireEvent.change(screen.getByLabelText(/Company Name/i), {
      target: { value: 'Apex Systems Pvt. Ltd.' },
    });
    fireEvent.change(screen.getByLabelText(/Company Website/i), {
      target: { value: 'https://example.com' },
    });
    fireEvent.change(screen.getByLabelText(/Industry Sector/i), {
      target: { value: 'Software & Technology' },
    });
    fireEvent.change(screen.getByLabelText(/Headquarters \/ Location/i), {
      target: { value: 'Bengaluru, India' },
    });
    fireEvent.change(screen.getByLabelText(/Recruiter Full Name/i), {
      target: { value: 'Siddharth Menon' },
    });
    fireEvent.change(screen.getByLabelText(/Official Work Email/i), {
      target: { value: 'recruiting@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/Official Contact Number/i), {
      target: { value: '+91 90000 00099' },
    });

    fireEvent.click(
      screen.getByRole('button', { name: 'Preview Access Request' }),
    );
    expect(
      screen.getByText('Access Request Preview Validated (Not Submitted)'),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Edit Request Preview' }),
    );
    expect(screen.getByLabelText(/Company Name/i)).toHaveValue(
      'Apex Systems Pvt. Ltd.',
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Preview Access Request' }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Reset Preview Form' }));
    expect(screen.getByLabelText(/Company Name/i)).toHaveValue('');
    expect(screen.queryByText(/\bQ\d{2}\b/)).not.toBeInTheDocument();
  });

  it('switches among Role Workspace, Login, Student Registration, and Recruiter Request in dev mode', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Dev Preview' }));
    fireEvent.change(
      screen.getByLabelText('Preview screen (development only)'),
      { target: { value: 'login' } },
    );
    expect(
      screen.getByText('Sign In to Placement Portal'),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Development Preview — Not Authentication'),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dev Preview' })).toHaveFocus();

    fireEvent.click(screen.getByRole('button', { name: 'Dev Preview' }));
    fireEvent.change(
      screen.getByLabelText('Preview screen (development only)'),
      { target: { value: 'student-registration' } },
    );
    expect(
      screen.getByText('Student Placement Registration'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dev Preview' })).toHaveFocus();

    fireEvent.click(screen.getByRole('button', { name: 'Dev Preview' }));
    fireEvent.change(
      screen.getByLabelText('Preview screen (development only)'),
      { target: { value: 'recruiter-registration' } },
    );
    expect(
      screen.getByText('Recruiter & Company Access Request'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dev Preview' })).toHaveFocus();
  });

  it('keeps SignedOutWorkspace free of dev switchers, auth forms, registration forms, and synthetic personas', () => {
    render(<SignedOutWorkspace />);

    expect(
      screen.queryByRole('button', { name: 'Dev Preview' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Development Preview — Not Authentication'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByLabelText('Preview screen (development only)'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByLabelText('Preview workspace role (development only)'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Sign In to Placement Portal'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Student Placement Registration'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Recruiter & Company Access Request'),
    ).not.toBeInTheDocument();
  });
});
