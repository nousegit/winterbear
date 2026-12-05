import type { ReactNode } from "react";

interface EmptyStateProps {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({
  eyebrow,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="border border-[#DED8CE] bg-[#EFECE6]/55 px-6 py-14 sm:py-20 text-center max-w-xl mx-auto">
      {eyebrow && (
        <p className="m-0 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#6E5B82] mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="m-0 text-2xl sm:text-3xl font-medium text-[#292722] tracking-tight mb-3">
        {title}
      </h2>
      <p className="m-0 text-sm text-[#5C574E] leading-relaxed mb-7 max-w-md mx-auto">
        {description}
      </p>
      {action && <div className="flex justify-center gap-3">{action}</div>}
    </div>
  );
}
