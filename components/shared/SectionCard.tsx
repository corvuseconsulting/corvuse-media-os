import { ReactNode } from "react";
import clsx from "clsx";

export function SectionCard({
  title,
  subtitle,
  children,
  className
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx("panel rounded-[var(--radius)] p-5", className)}>
      <div className="mb-4">
        <h2 className="font-display text-2xl text-white">{title}</h2>
        {subtitle ? (
          <p className="mt-1 text-sm leading-6 text-[var(--text-secondary)]">{subtitle}</p>
        ) : null}
      </div>
      {children}
    </div>
  );
}
