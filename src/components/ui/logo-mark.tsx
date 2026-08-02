import Image from "next/image";

/** Intrinsic proportions of `logo.webp`, used to derive the rendered height. */
const LOGO_ASPECT = 618 / 507;

/**
 * The YECO CLIMATE mark.
 *
 * The brand artwork is a rendered image rather than flat vector shapes — the
 * metallic wordmark and the shaded leaf do not reduce to paths — so it ships as
 * a trimmed WebP. It carries both dark outlines and light highlights, which is
 * what lets the same file sit on the dark and the light theme.
 *
 * @param width - Intrinsic width in pixels, used until CSS applies.
 * @param className - Width classes for responsive sizing, e.g. `w-18 sm:w-21`.
 *
 * @example
 * <LogoMark width={84} className="w-[68px] sm:w-[84px]" />
 */
export function LogoMark({
  width = 132,
  className = "",
  priority = false,
}: {
  width?: number;
  className?: string;
  /** Set where the mark is part of the first paint, such as the header. */
  priority?: boolean;
}) {
  return (
    <Image
      src="/images/logo.webp"
      alt="YECO CLIMATE"
      width={width}
      height={Math.round(width / LOGO_ASPECT)}
      priority={priority}
      sizes={`${width * 2}px`}
      // Only the height is fixed here; `w-auto` would outrank the responsive
      // width classes callers pass, since which of two width utilities wins
      // depends on Tailwind's output order rather than the class attribute.
      className={`h-auto ${className}`}
    />
  );
}
