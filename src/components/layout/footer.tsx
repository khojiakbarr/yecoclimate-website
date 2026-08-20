import { useTranslations } from "next-intl";

import { LogoMark } from "@/components/ui/logo-mark";
import { CONTACTS } from "@/config/contacts";
import { CATALOG } from "@/data/catalog";
import { Link } from "@/i18n/routing";

const SECTIONS = ["why", "catalog", "technology", "smart", "faq"] as const;

const SOCIALS = [
  { key: "instagram", href: CONTACTS.instagram.href, label: "Instagram" },
  { key: "telegram", href: CONTACTS.telegram.href, label: "Telegram" },
  { key: "youtube", href: CONTACTS.youtube.href, label: "YouTube" },
] as const;

/** Site footer: brand blurb, section links, catalogue links and contacts. */
export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const catalog = useTranslations("catalog");
  const channels = useTranslations("contact.channels");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface-sunken">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <LogoMark width={132} className="text-content" />
            <p className="max-w-xs text-sm leading-relaxed text-content-muted">
              {t("tagline")}
            </p>
            <div className="flex gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="grid size-11 place-items-center rounded-full border border-line text-content-muted transition-colors duration-200 hover:border-brand-400 hover:text-brand-400"
                >
                  <SocialIcon name={social.key} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label={t("navTitle")} className="flex flex-col gap-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-content">
              {t("navTitle")}
            </h3>
            {SECTIONS.map((section) => (
              <Link
                key={section}
                href={`/#${section}`}
                className="text-sm text-content-muted transition-colors hover:text-brand-400"
              >
                {nav(section)}
              </Link>
            ))}
          </nav>

          <nav aria-label={t("catalogTitle")} className="flex flex-col gap-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-content">
              {t("catalogTitle")}
            </h3>
            {CATALOG.map((category) => (
              <Link
                key={category.slug}
                href={`/catalog/${category.slug}`}
                className="text-sm text-content-muted transition-colors hover:text-brand-400"
              >
                {catalog(`categories.${category.slug}.name`)}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-content">
              {t("contactTitle")}
            </h3>
            <a
              href={CONTACTS.phonePrimary.href}
              className="text-sm text-content-muted transition-colors hover:text-brand-400"
            >
              {CONTACTS.phonePrimary.display}
            </a>
            <a
              href={CONTACTS.phoneOffice.href}
              className="text-sm text-content-muted transition-colors hover:text-brand-400"
            >
              {CONTACTS.phoneOffice.display}
            </a>
            {CONTACTS.email ? (
              <a
                href={`mailto:${CONTACTS.email}`}
                className="text-sm text-content-muted transition-colors hover:text-brand-400"
              >
                {CONTACTS.email}
              </a>
            ) : null}
            <a
              href={CONTACTS.locations.tashkent.maps}
              target="_blank"
              rel="noreferrer noopener"
              className="text-sm text-content-muted transition-colors hover:text-brand-400"
            >
              {channels("addressTashkentValue")}
            </a>
            <a
              href={CONTACTS.locations.andijon.maps}
              target="_blank"
              rel="noreferrer noopener"
              className="text-sm text-content-muted transition-colors hover:text-brand-400"
            >
              {channels("addressAndijonValue")}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-content-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} YECO CLIMATE. {t("rights")}
          </p>
          <p>Tashkent, Uzbekistan</p>
        </div>
      </div>
    </footer>
  );
}

/** Minimal brand glyphs for the social links. */
function SocialIcon({ name }: { name: "instagram" | "telegram" | "youtube" }) {
  const shared = {
    viewBox: "0 0 24 24",
    className: "size-5",
    "aria-hidden": true,
  } as const;

  if (name === "instagram") {
    return (
      <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "telegram") {
    return (
      <svg {...shared} fill="currentColor">
        <path d="M21.6 4.3 3.4 11.3c-1 .4-1 1.2-.2 1.4l4.6 1.4 1.8 5.4c.2.6.4.8 1 .8.5 0 .7-.2 1-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.5c.3-1.2-.5-1.8-1.8-1.5Zm-3.2 3.8-8 7.2-.3 3.3-1.6-4.9 9.4-6c.4-.3.8-.1.5.4Z" />
      </svg>
    );
  }

  return (
    <svg {...shared} fill="currentColor">
      <path d="M22.5 7.2c-.3-1.1-1-1.9-2.1-2.2C18.5 4.5 12 4.5 12 4.5s-6.5 0-8.4.5C2.5 5.3 1.8 6.1 1.5 7.2 1 9.1 1 12 1 12s0 2.9.5 4.8c.3 1.1 1 1.9 2.1 2.2 1.9.5 8.4.5 8.4.5s6.5 0 8.4-.5c1.1-.3 1.8-1.1 2.1-2.2.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8ZM9.9 15.5V8.5l6.1 3.5-6.1 3.5Z" />
    </svg>
  );
}
