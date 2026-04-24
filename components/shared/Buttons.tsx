import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
}) {
  return (
    <button
      className={clsx(
        "rounded-xl border px-4 py-2 text-sm transition disabled:cursor-not-allowed disabled:opacity-40",
        variant === "primary" &&
          "border-[var(--accent)] bg-[var(--accent)]/12 text-white hover:bg-[var(--accent)]/20",
        variant === "secondary" &&
          "border-[var(--border-light)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-white",
        variant === "ghost" &&
          "border-transparent bg-transparent text-[var(--text-secondary)] hover:text-white",
        className
      )}
      {...props}
    />
  );
}
