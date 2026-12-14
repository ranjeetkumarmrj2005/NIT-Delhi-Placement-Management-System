const MS_PER_DAY = 86_400_000;
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

const SHORT_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

function parseIsoDateUtcMs(isoDate: string): number | null {
  const match = ISO_DATE_PATTERN.exec(isoDate.trim());
  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utcMs = Date.UTC(year, month - 1, day);
  const check = new Date(utcMs);

  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }

  return utcMs;
}

/**
 * Formats an ISO YYYY-MM-DD date string in UTC without timezone drift.
 */
export function formatCalendarDate(isoDate: string): string {
  const utcMs = parseIsoDateUtcMs(isoDate);
  if (utcMs === null) {
    return isoDate;
  }
  return SHORT_DATE_FORMATTER.format(new Date(utcMs));
}

/**
 * Computes a relative label for a past notice date relative to an explicit reference date.
 * Never calls Date.now() so preview snapshots remain deterministic.
 */
export function formatRelativeNoticeDate(
  noticeIsoDate: string,
  referenceIsoDate: string,
): string {
  const targetMs = parseIsoDateUtcMs(noticeIsoDate);
  const referenceMs = parseIsoDateUtcMs(referenceIsoDate);

  if (targetMs === null || referenceMs === null) {
    return noticeIsoDate;
  }

  const daysAgo = Math.round((referenceMs - targetMs) / MS_PER_DAY);
  if (daysAgo === 0) {
    return 'Today';
  }
  if (daysAgo === 1) {
    return 'Yesterday';
  }
  if (daysAgo > 1 && daysAgo <= 6) {
    return `${daysAgo} days ago`;
  }
  return SHORT_DATE_FORMATTER.format(new Date(targetMs));
}

export interface DeadlineStatusDisplay {
  label: string;
  formattedDate: string;
  isUrgent: boolean;
  isOverdue: boolean;
}

/**
 * Computes deadline display text and urgency (< 7 days remaining) against an explicit reference date.
 * Overdue deadlines are always flagged as closed/overdue rather than upcoming.
 */
export function formatDeadlineStatus(
  deadlineIsoDate: string,
  referenceIsoDate: string,
): DeadlineStatusDisplay {
  const deadlineMs = parseIsoDateUtcMs(deadlineIsoDate);
  const referenceMs = parseIsoDateUtcMs(referenceIsoDate);

  if (deadlineMs === null || referenceMs === null) {
    return {
      label: deadlineIsoDate,
      formattedDate: deadlineIsoDate,
      isUrgent: false,
      isOverdue: false,
    };
  }

  const formattedDate = SHORT_DATE_FORMATTER.format(new Date(deadlineMs));
  const daysRemaining = Math.round((deadlineMs - referenceMs) / MS_PER_DAY);

  if (daysRemaining < 0) {
    return {
      label: `Closed on ${formattedDate}`,
      formattedDate,
      isUrgent: false,
      isOverdue: true,
    };
  }

  if (daysRemaining === 0) {
    return {
      label: 'Due today',
      formattedDate,
      isUrgent: true,
      isOverdue: false,
    };
  }

  if (daysRemaining === 1) {
    return {
      label: '1 day left',
      formattedDate,
      isUrgent: true,
      isOverdue: false,
    };
  }

  if (daysRemaining < 7) {
    return {
      label: `${daysRemaining} days left`,
      formattedDate,
      isUrgent: true,
      isOverdue: false,
    };
  }

  return {
    label: `Closes ${formattedDate}`,
    formattedDate,
    isUrgent: false,
    isOverdue: false,
  };
}
