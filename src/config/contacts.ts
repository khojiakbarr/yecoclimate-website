/**
 * Company contact details, in one place.
 *
 * Sourced from the client's Instagram bio and Taplink page. E-mail and opening
 * hours have not been supplied yet — leave them `null` and the UI (and the
 * LocalBusiness JSON-LD) omits them instead of showing a placeholder.
 */
export const CONTACTS = {
  phonePrimary: {
    display: "+998 50 711 11 15",
    href: "tel:+998507111115",
  },
  phoneOffice: {
    display: "+998 93 000 06 00",
    href: "tel:+998930000600",
  },
  telegram: {
    handle: "@yeco_climate",
    href: "https://t.me/yeco_climate",
  },
  instagram: {
    handle: "@yecoclimate",
    href: "https://instagram.com/yecoclimate/",
  },
  youtube: {
    handle: "@Yecoclimate_uz",
    href: "https://www.youtube.com/@Yecoclimate_uz",
  },
  /**
   * Two premises: the Tashkent shop and the Andijon office. Tashkent is the
   * primary for the LocalBusiness schema; both are shown in the contact block
   * and the footer. Street addresses stay untranslated here — structured data
   * is read by crawlers, the displayed versions live in the message files.
   */
  locations: {
    tashkent: {
      maps: "https://maps.app.goo.gl/v3xUDNJrpuHatzXs8",
      latitude: 41.35375,
      longitude: 69.255222,
      streetAddress: "Jomiy bozor",
    },
    andijon: {
      maps: "https://www.google.com/maps?q=40.671802,72.067353",
      latitude: 40.671802,
      longitude: 72.067353,
      streetAddress: "Shahrixon tumani",
    },
  },
  /** Pending from the client. */
  email: null as string | null,
  openingHours: null as string | null,
} as const;

export const SOCIAL_LINKS = [
  CONTACTS.instagram.href,
  CONTACTS.youtube.href,
  CONTACTS.telegram.href,
];
