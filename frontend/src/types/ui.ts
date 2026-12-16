export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

/** Semantic status tones aligned with Stage 1 wireframes and design tokens. */
export type StatusTone = 'verified' | 'pending' | 'flagged' | 'applied' | 'neutral';

export type StatusBadgeSize = 'sm' | 'md';

/** Common plain-English status indicators shared across workflows without implying institutional policy. */
export type StatusPresetKey =
  | 'pending'
  | 'verified'
  | 'approved'
  | 'rejected'
  | 'in_review';

export type AlertTone = 'info' | 'success' | 'warning' | 'error';
