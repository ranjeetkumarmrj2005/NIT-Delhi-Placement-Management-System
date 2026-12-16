import type { ReactNode } from 'react';
import { FolderOpen } from 'lucide-react';
import { Card } from './Card';

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
}

/**
 * Standardized empty state card matching wireframe §2.3.
 */
export function EmptyState({
  title,
  description,
  icon,
  action,
}: EmptyStateProps) {
  return (
    <Card className="px-6 py-10 text-center">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#F1F5F9] text-[#475569]">
        {icon ?? <FolderOpen className="h-5 w-5" aria-hidden="true" />}
      </div>
      <h3 className="mt-3 text-base leading-6 font-semibold text-[#0F172A]">
        {title}
      </h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm leading-6 text-[#475569]">
        {description}
      </p>
      {action && (
        <div className="mt-4 flex flex-wrap justify-center gap-2">{action}</div>
      )}
    </Card>
  );
}
