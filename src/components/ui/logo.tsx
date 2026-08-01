import { LogoMark } from "@/components/ui/logo-mark";
import { Link } from "@/i18n/routing";

/**
 * The YECO CLIMATE wordmark, linking to the home page.
 *
 * @param width - Rendered width in pixels; height follows the mark's aspect ratio.
 */
export function Logo({
  className = "",
  width = 132,
}: {
  className?: string;
  width?: number;
}) {
  return (
    <Link
      href="/"
      aria-label="YECO CLIMATE"
      className={`inline-flex text-content transition-opacity duration-200 hover:opacity-80 ${className}`}
    >
      <LogoMark width={width} />
    </Link>
  );
}
