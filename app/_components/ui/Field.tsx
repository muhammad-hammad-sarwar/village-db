import type { ReactNode } from "react";

/** Shared look for inputs, selects and textareas. */
export const controlClass =
  "block w-full rounded-control border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus-visible:border-forest focus-visible:outline-2 focus-visible:outline-forest/25 aria-[invalid=true]:border-maroon";

type Props = {
  /** id of the control inside; error text gets id `${htmlFor}-error`, hint `${htmlFor}-hint` */
  htmlFor: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
};

export default function Field({
  htmlFor,
  label,
  required,
  optional,
  hint,
  error,
  children,
  className = "",
}: Props) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-xs font-semibold text-forest-deep"
      >
        {label}
        {required && <span className="text-maroon"> *</span>}
        {optional && (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p
          id={`${htmlFor}-hint`}
          className="mt-1.5 text-xs leading-relaxed text-muted"
        >
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${htmlFor}-error`}
          className="mt-1.5 text-xs font-medium text-maroon"
        >
          {error}
        </p>
      )}
    </div>
  );
}
