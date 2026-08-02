import type { ComponentPropsWithoutRef, ReactNode } from "react";

const CONTROL_CLASSES =
  "w-full rounded-xl border bg-surface px-4 text-base text-content placeholder:text-content-subtle transition-colors duration-200 focus:border-brand-400 focus:outline-none";

type FieldShellProps = {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  /** Lets the field absorb spare height in a stretched form. */
  grow?: boolean;
  children: ReactNode;
};

/** Label + control + inline error, used by every form control on the site. */
function FieldShell({
  label,
  htmlFor,
  error,
  hint,
  grow = false,
  children,
}: FieldShellProps) {
  return (
    <div className={`flex flex-col gap-2 ${grow ? "min-h-0 flex-1" : ""}`}>
      <label
        htmlFor={htmlFor}
        className="flex items-baseline gap-2 text-sm font-semibold text-content"
      >
        {label}
        {hint ? (
          <span className="text-xs font-normal text-content-subtle">
            {hint}
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="text-xs text-red-400"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Single-line text input with label and inline validation message. */
export function TextField({
  label,
  error,
  hint,
  id,
  className = "",
  ...props
}: {
  label: string;
  error?: string;
  hint?: string;
  id: string;
} & ComponentPropsWithoutRef<"input">) {
  return (
    <FieldShell label={label} htmlFor={id} error={error} hint={hint}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${CONTROL_CLASSES} h-12 ${
          error ? "border-red-400/70" : "border-line"
        } ${className}`}
        {...props}
      />
    </FieldShell>
  );
}

/** Multi-line input with label and inline validation message. */
export function TextAreaField({
  label,
  error,
  hint,
  id,
  grow = false,
  className = "",
  ...props
}: {
  label: string;
  error?: string;
  hint?: string;
  id: string;
  /** Fills the leftover height instead of leaving the form card part empty. */
  grow?: boolean;
} & ComponentPropsWithoutRef<"textarea">) {
  return (
    <FieldShell
      label={label}
      htmlFor={id}
      error={error}
      hint={hint}
      grow={grow}
    >
      <textarea
        id={id}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${CONTROL_CLASSES} resize-y py-3 ${
          grow ? "min-h-[7rem] flex-1" : ""
        } ${error ? "border-red-400/70" : "border-line"} ${className}`}
        {...props}
      />
    </FieldShell>
  );
}
