import { describe, expect, it } from 'vitest';
import {
  formatCalendarDate,
  formatDeadlineStatus,
  formatRelativeNoticeDate,
} from '../dateFormatting';

describe('dashboards dateFormatting pure utilities', () => {
  const REF = '2026-12-14';

  it('formats ISO calendar dates safely in UTC without local-timezone off-by-one shifts', () => {
    expect(formatCalendarDate('2026-12-18')).toBe('Dec 18, 2026');
    expect(formatCalendarDate('2026-02-30')).toBe('2026-02-30');
  });

  it('computes relative notice dates deterministically against referenceDate', () => {
    expect(formatRelativeNoticeDate('2026-12-14', REF)).toBe('Today');
    expect(formatRelativeNoticeDate('2026-12-13', REF)).toBe('Yesterday');
    expect(formatRelativeNoticeDate('2026-12-11', REF)).toBe('3 days ago');
    expect(formatRelativeNoticeDate('2026-12-08', REF)).toBe('6 days ago');
    expect(formatRelativeNoticeDate('2026-12-01', REF)).toBe('Dec 1, 2026');
  });

  it('flags deadlines under 7 days as urgent and never presents overdue deadlines as upcoming', () => {
    expect(formatDeadlineStatus('2026-12-14', REF)).toEqual({
      label: 'Due today',
      formattedDate: 'Dec 14, 2026',
      isUrgent: true,
      isOverdue: false,
    });

    expect(formatDeadlineStatus('2026-12-15', REF)).toEqual({
      label: '1 day left',
      formattedDate: 'Dec 15, 2026',
      isUrgent: true,
      isOverdue: false,
    });

    expect(formatDeadlineStatus('2026-12-18', REF)).toEqual({
      label: '4 days left',
      formattedDate: 'Dec 18, 2026',
      isUrgent: true,
      isOverdue: false,
    });

    expect(formatDeadlineStatus('2026-12-21', REF)).toEqual({
      label: 'Closes Dec 21, 2026',
      formattedDate: 'Dec 21, 2026',
      isUrgent: false,
      isOverdue: false,
    });

    expect(formatDeadlineStatus('2026-12-10', REF)).toEqual({
      label: 'Closed on Dec 10, 2026',
      formattedDate: 'Dec 10, 2026',
      isUrgent: false,
      isOverdue: true,
    });
  });
});
