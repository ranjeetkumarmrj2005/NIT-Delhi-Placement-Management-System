import {
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  CheckCircle2,
  CheckSquare,
  ClipboardCheck,
  FilePenLine,
  FileSpreadsheet,
  FileText,
  History,
  KeyRound,
  LayoutDashboard,
  Megaphone,
  PlusCircle,
  ScrollText,
  Settings,
  ShieldCheck,
  Upload,
  UserCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { NavIconKey, NavItem } from '../types/navigation';

const NAV_ICON_MAP: Record<NavIconKey, LucideIcon> = {
  dashboard: LayoutDashboard,
  profile: UserCheck,
  eligible: CheckCircle2,
  drives: Briefcase,
  applications: FileText,
  notifications: Bell,
  companies: Building2,
  excel: FileSpreadsheet,
  announcements: Megaphone,
  reports: BarChart3,
  verification: ClipboardCheck,
  corrections: FilePenLine,
  overrides: ShieldCheck,
  approvals: CheckSquare,
  auditSummary: History,
  proposeDrive: PlusCircle,
  sharedApplicants: Users,
  submitResults: Upload,
  users: Users,
  roles: KeyRound,
  settings: Settings,
  auditLogs: ScrollText,
};

export interface SidebarNavProps {
  /** Role-filtered navigation items from centralized roleNavigation config. */
  items: readonly NavItem[];
  /** Currently selected navigation item ID. */
  activeItemId: string | null | undefined;
  /** Called when the user selects a navigation destination. */
  onSelectItem: (itemId: string) => void;
  /** Optional plain-English status note (e.g., for optional portal previews). */
  optionalNotice?: string;
  /** Fallback text when a role has no assigned navigation destinations. */
  emptyMessage?: string;
}

/**
 * Accessible role-aware sidebar navigation list rendered inside AppLayout's navy sidebar.
 */
export function SidebarNav({
  items,
  activeItemId,
  onSelectItem,
  optionalNotice,
  emptyMessage = 'No navigation destinations are available for this workspace.',
}: SidebarNavProps) {
  if (items.length === 0) {
    return (
      <div
        role="status"
        className="rounded-lg border border-[#334155] bg-[#1E293B]/60 px-3.5 py-3.5 text-[13px] leading-5 text-[#CBD5E1]"
      >
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <p className="px-3.5 pb-1 text-xs font-semibold tracking-wider text-[#94A3B8] uppercase">
          Menu
        </p>

        <ul className="space-y-1.5">
          {items.map((item) => {
            const Icon = NAV_ICON_MAP[item.icon];
            const isActive = item.id === activeItemId;

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelectItem(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={[
                    'flex min-h-[42px] w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]',
                    isActive
                      ? 'bg-[#1E3A8A] font-medium text-white shadow-xs'
                      : 'font-normal text-[#CBD5E1] hover:bg-[#1E293B] hover:text-white',
                  ].join(' ')}
                >
                  <Icon
                    className={[
                      'h-[18px] w-[18px] shrink-0',
                      isActive ? 'text-white' : 'text-[#94A3B8]',
                    ].join(' ')}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {optionalNotice && (
        <div
          role="note"
          className="rounded-lg border border-[#334155] bg-[#1E293B]/70 px-3.5 py-3 text-[13px] leading-5 text-[#CBD5E1]"
        >
          {optionalNotice}
        </div>
      )}
    </div>
  );
}
