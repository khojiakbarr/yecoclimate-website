import { CONTACTS, SOCIAL_LINKS } from "@/config/contacts";
import { SITE_NAME, SITE_URL } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/metadata";

/**
 * Renders a JSON-LD block.
 *
 * Structured data is injected as a script tag rather than assembled in
 * `metadata`, because Next's metadata API has no first-class support for it.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Organisation + local business identity, emitted once on the home page. */
export function organizationSchema(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${SITE_URL}#organization`,
    name: SITE_NAME,
    url: absoluteUrl(locale),
    description,
    logo: `${SITE_URL}/web-app-manifest-512x512.png`,
    image: `${SITE_URL}/images/hero-unit.webp`,
    telephone: [CONTACTS.phonePrimary.display, CONTACTS.phoneOffice.display],
    sameAs: SOCIAL_LINKS,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tashkent",
      addressCountry: "UZ",
      // Street address is pending from the client; omitted rather than faked.
      ...(CONTACTS.streetAddress
        ? { streetAddress: CONTACTS.streetAddress }
        : {}),
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CONTACTS.maps.latitude,
      longitude: CONTACTS.maps.longitude,
    },
    areaServed: { "@type": "Country", name: "Uzbekistan" },
    ...(CONTACTS.email ? { email: CONTACTS.email } : {}),
    ...(CONTACTS.openingHours
      ? { openingHours: CONTACTS.openingHours }
      : {}),
  };
}

/** FAQPage schema built from the same questions the accordion renders. */
export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** Product schema for a catalogue category. */
export function productSchema({
  locale,
  slug,
  name,
  description,
  image,
}: {
  locale: Locale;
  slug: string;
  name: string;
  description: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: `${SITE_URL}${image}`,
    brand: { "@type": "Brand", name: SITE_NAME },
    category: name,
    url: absoluteUrl(locale, `catalog/${slug}`),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "UZS",
      availability: "https://schema.org/InStock",
      seller: { "@id": `${SITE_URL}#organization` },
    },
  };
}

/** Breadcrumb trail for catalogue pages. */
export function breadcrumbSchema(
  items: { name: string; url: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
