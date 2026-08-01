import type { ReactNode } from "react";

/**
 * Standard page section wrapper: consistent vertical rhythm and max width.
 *
 * Every landing and catalogue section is built on this so spacing stays on the
 * design scale instead of drifting per-section.
 */
export function Section({
  id,
  children,
  className = "",
  width = "default",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  width?: "default" | "wide";
}) {
  const maxWidth = width === "wide" ? "max-w-[90rem]" : "max-w-6xl";

  return (
    <section id={id} className={`px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      <div className={`mx-auto w-full ${maxWidth}`}>{children}</div>
    </section>
  );
}

/**
 * Section heading block: eyebrow label, title and optional lead paragraph.
 *
 * @param align - `center` for landing sections, `left` for catalogue pages.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const alignment =
    align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 ${alignment} ${className}`}>
      {eyebrow ? (
        <span className="eyebrow" data-reveal>
          <span aria-hidden="true" className="h-px w-6 bg-brand-400" />
          {eyebrow}
        </span>
      ) : null}
      <h2
        className="max-w-3xl text-3xl sm:text-4xl md:text-5xl"
        data-reveal
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={`max-w-2xl text-base leading-relaxed text-content-muted sm:text-lg ${
            align === "center" ? "mx-auto" : ""
          }`}
          data-reveal
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
