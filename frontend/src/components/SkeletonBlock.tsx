import { Card } from './Card';

export interface SkeletonBlockProps {
  className?: string;
}

/**
 * Subtle non-distracting loading placeholder preserving layout geometry.
 */
export function SkeletonBlock({ className = 'h-4 w-full' }: SkeletonBlockProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md bg-[#E2E8F0] ${className}`}
    />
  );
}

export function SkeletonCard() {
  return (
    <Card className="space-y-3 p-5">
      <span className="sr-only">Loading content...</span>
      <SkeletonBlock className="h-3.5 w-1/3" />
      <SkeletonBlock className="h-7 w-1/2" />
      <SkeletonBlock className="h-3 w-2/3" />
    </Card>
  );
}
