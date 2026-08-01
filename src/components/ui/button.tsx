import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { Link } from "@/i18n/routing";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-brand-500 text-white shadow-elevation-2 hover:bg-brand-400 hover:shadow-elevation-3 active:bg-brand-600",
  secondary:
    "border border-line-strong bg-surface-elevated text-content hover:border-brand-400 hover:text-brand-400",
  ghost: "text-content-muted hover:text-brand-400",
};

const SIZES: Record<Size, string> = {
  // Minimum 44px tall to satisfy the touch-target guideline. The large size
  // steps down on phones so a pair of buttons still fits on one row; sizing it
  // here rather than per-usage avoids the class conflicts that overriding
  // padding or text size from the outside would run into.
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-5 text-sm sm:h-13 sm:px-7 sm:text-base",
};

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold tracking-tight transition-all duration-200 ease-[var(--ease-out-brand)] disabled:cursor-not-allowed disabled:opacity-60";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

/**
 * Primary call-to-action button.
 *
 * One component covers every button style on the site; new looks are added as a
 * `variant` rather than as a parallel component.
 *
 * @example
 * <Button variant="secondary" size="lg">Catalogue</Button>
 */
export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: CommonProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button
      className={`${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

/** Locale-aware link styled as a {@link Button}. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  children,
  href,
  ...props
}: CommonProps & { href: string } & Omit<
    ComponentPropsWithoutRef<"a">,
    "href"
  >) {
  const isExternal = /^(https?:|tel:|mailto:)/.test(href);
  const classes = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  if (isExternal) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
