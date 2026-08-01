export type IconName =
  | "leaf"
  | "bolt"
  | "sound"
  | "temperature"
  | "shield"
  | "droplet"
  | "snowflake"
  | "sun"
  | "phone"
  | "chevron"
  | "chevronDown"
  | "arrow"
  | "check"
  | "download";

const PATHS: Record<IconName, string> = {
  leaf: "M20 4c0 8.5-4.6 13-11 13H6c0-8 4.8-12 11-12.6M6 20c0-4.5 2-7.8 6-10",
  bolt: "M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8.5Z",
  sound: "M4 9.5h3.5L12 5v14l-4.5-4.5H4v-5ZM16 9a4.2 4.2 0 0 1 0 6M18.8 6.2a8 8 0 0 1 0 11.6",
  temperature:
    "M12 3.5a2.2 2.2 0 0 1 2.2 2.2v7.6a4.6 4.6 0 1 1-4.4 0V5.7A2.2 2.2 0 0 1 12 3.5Z",
  shield: "M12 3 4.8 6v5.6c0 4.4 3 8 7.2 9.4 4.2-1.4 7.2-5 7.2-9.4V6L12 3Z",
  droplet: "M12 3.2 6.8 10a6.4 6.4 0 1 0 10.4 0L12 3.2Z",
  snowflake:
    "M12 2v20M4.2 6.5l15.6 9M19.8 6.5l-15.6 9M12 6l-2.6-2.4M12 6l2.6-2.4M12 18l-2.6 2.4M12 18l2.6 2.4",
  sun: "M12 6.6a5.4 5.4 0 1 0 0 10.8 5.4 5.4 0 0 0 0-10.8ZM12 1.6v2.2M12 20.2v2.2M2.6 12h2.2M19.2 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6",
  phone:
    "M7 3.5h3l1.5 4-2 1.4a12.5 12.5 0 0 0 5.6 5.6l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 3.5 5.7 2 2 0 0 1 5.5 3.5H7Z",
  chevron: "m8 5 7 7-7 7",
  chevronDown: "m5 8.5 7 7 7-7",
  arrow: "M4.5 12h15m0 0-6-6m6 6-6 6",
  check: "m4.5 12.5 5 5 10-11",
  download: "M12 3.5v12m0 0 4.5-4.5M12 15.5 7.5 11M4.5 19.5h15",
};

/**
 * Single-stroke icon set used across the site.
 *
 * One component covers every glyph so stroke weight and sizing stay uniform;
 * new glyphs are added to {@link PATHS} rather than as separate components.
 */
export function Icon({
  name,
  className = "size-5",
  strokeWidth = 1.6,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
