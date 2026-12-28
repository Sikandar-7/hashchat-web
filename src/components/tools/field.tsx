import type { ReactNode } from "react";

/** Shared look of the tools' inputs: label above, help under, error in its place. */

export const inputClass =
  "mt-2 w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-base text-ink placeholder:text-ink-faint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-sky aria-[invalid=true]:border-[#ff8589]";

export const buttonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-brand-sky disabled:cursor-not-allowed disabled:opacity-50";

export function Field({
  id,
  label,
  help,
  error,
  aside,
  children,
}: {
  id: string;
  label: string;
  help?: ReactNode;
  error?: string;
  /** Small text at the end of the label row, such as a character count. */
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {label}
        </label>
        {aside ? <span className="shrink-0 text-xs text-ink-faint">{aside}</span> : null}
      </div>
      {children}
      {error ? (
        <p id={`${id}-note`} className="mt-2 text-sm text-[#ff9da0]">
          {error}
        </p>
      ) : help ? (
        <p id={`${id}-note`} className="mt-2 text-sm leading-relaxed text-ink-faint">
          {help}
        </p>
      ) : null}
    </div>
  );
}
