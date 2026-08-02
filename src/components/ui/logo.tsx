import { LogoMark } from "@/components/ui/logo-mark";
import { Link } from "@/i18n/routing";

/**
 * The YECO CLIMATE wordmark, linking to the home page.
 *
 * @param width - Intrinsic width in pixels, used until CSS applies.
 * @param markClassName - Width classes for responsive sizing, e.g. `w-18 sm:w-21`.
 */
export function Logo({
  className = "",
  markClassName = "",
  width = 132,
  priority = false,
}: {
  className?: string;
  markClassName?: string;
  width?: number;
  /** Set where the mark is part of the first paint, such as the header. */
  priority?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="YECO CLIMATE"
      className={`inline-flex text-content transition-opacity duration-200 hover:opacity-80 ${className}`}
    >
      <LogoMark width={width} className={markClassName} priority={priority} />
    </Link>
  );
}
