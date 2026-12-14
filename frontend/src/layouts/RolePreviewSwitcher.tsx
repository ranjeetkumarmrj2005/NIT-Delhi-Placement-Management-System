import { ROLE_NAVIGATION, USER_ROLES } from './roleNavigation';
import type { UserRole } from '../types/navigation';

export interface RolePreviewSwitcherProps {
  /** Currently previewed role in development mode. */
  selectedRole: UserRole;
  /** Callback invoked when switching the preview role. */
  onChangeRole: (role: UserRole) => void;
  /** Render full-width inside a panel stacked vertically. */
  fullWidth?: boolean;
}

/**
 * Development-only workspace role selector.
 * Clearly labeled as a UI preview; real authentication and RBAC enforcement run on the backend.
 */
export function RolePreviewSwitcher({
  selectedRole,
  onChangeRole,
  fullWidth = false,
}: RolePreviewSwitcherProps) {
  return (
    <div className={fullWidth ? 'w-full space-y-1.5' : 'flex items-center gap-2'}>
      <label
        htmlFor="dev-role-preview-select"
        className={
          fullWidth
            ? 'block text-xs font-medium text-[#475569]'
            : 'sr-only'
        }
      >
        Preview workspace role (development only)
      </label>

      <select
        id="dev-role-preview-select"
        aria-label="Preview workspace role (development only)"
        value={selectedRole}
        onChange={(event) => onChangeRole(event.target.value as UserRole)}
        className={
          fullWidth
            ? 'h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]'
            : 'h-10 rounded-lg border border-[#CBD5E1] bg-white px-3 text-[13px] font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]'
        }
      >
        {USER_ROLES.map((roleKey) => (
          <option key={roleKey} value={roleKey}>
            {ROLE_NAVIGATION[roleKey].roleLabel}
          </option>
        ))}
      </select>
    </div>
  );
}
