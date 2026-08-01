/**
 * Company contact details, in one place.
 *
 * Sourced from the client's Instagram bio and Taplink page. The street address,
 * e-mail and opening hours have not been supplied yet — leave them `null` and the
 * UI (and the LocalBusiness JSON-LD) omits them instead of showing a placeholder.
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
  maps: {
    href: "https://maps.app.goo.gl/v3xUDNJrpuHatzXs8",
    /** Coordinates read off the shared Google Maps pin. */
    latitude: 41.35375,
    longitude: 69.255222,
  },
  /** Pending from the client. */
  email: null as string | null,
  streetAddress: null as string | null,
  openingHours: null as string | null,
} as const;

export const SOCIAL_LINKS = [
  CONTACTS.instagram.href,
  CONTACTS.youtube.href,
  CONTACTS.telegram.href,
];
