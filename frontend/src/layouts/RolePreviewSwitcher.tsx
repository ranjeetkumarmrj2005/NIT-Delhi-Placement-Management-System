import { ROLE_NAVIGATION, USER_ROLES } from './roleNavigation';
import type { UserRole } from '../types/navigation';

export interface RolePreviewSwitcherProps {
  /** Currently previewed role in development mode. */
  selectedRole: UserRole;
  /** Callback invoked when switching the preview role. */
  onChangeRole: (role: UserRole) => void;
}

/**
 * Development-only workspace role selector.
 * Clearly labeled as a UI preview; real authentication and RBAC enforcement run on the backend.
 */
export function RolePreviewSwitcher({
  selectedRole,
  onChangeRole,
}: RolePreviewSwitcherProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="hidden rounded-md border border-[#F59E0B]/40 bg-[#FFFBEB] px-2 py-1 text-[11px] font-medium text-[#B45309] xl:inline-flex">
        Dev Role Preview (Not Auth)
      </span>

      <label
        htmlFor="dev-role-preview-select"
        className="sr-only"
      >
        Preview workspace role (development only)
      </label>

      <select
        id="dev-role-preview-select"
        aria-label="Preview workspace role (development only)"
        value={selectedRole}
        onChange={(event) => onChangeRole(event.target.value as UserRole)}
        className="h-9 max-w-[140px] truncate rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-xs font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:max-w-none"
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
