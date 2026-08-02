import { useTranslations } from "next-intl";

/**
 * German technology mark shown beside the logo.
 *
 * The flag is drawn inline rather than written as the 🇩🇪 emoji, which Windows
 * renders as the letters "DE" instead of a flag.
 *
 * The wording is dropped below `sm`, where the header bar has no room left once
 * the logo, language control, theme toggle and menu button are placed; the flag
 * alone still reads at that size.
 */
export function GermanTech({ className = "" }: { className?: string }) {
  const t = useTranslations("nav");

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-1 ${className}`}
    >
      <svg
        viewBox="0 0 5 3"
        role="img"
        aria-label="Deutschland"
        className="h-3 w-[1.125rem] shrink-0 rounded-[2px]"
      >
        <rect width="5" height="1" y="0" fill="#000000" />
        <rect width="5" height="1" y="1" fill="#DD0000" />
        <rect width="5" height="1" y="2" fill="#FFCE00" />
      </svg>
      <span className="hidden whitespace-nowrap font-display text-[0.7rem] font-semibold tracking-wide text-content-subtle sm:inline">
        {t("germanTech")}
      </span>
    </span>
  );
}
