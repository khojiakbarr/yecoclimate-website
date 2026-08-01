import type { MetadataRoute } from "next";

import { SITE_NAME, THEME_COLOR } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Issiqlik nasoslari`,
    short_name: SITE_NAME,
    description:
      "Uy va biznes uchun energiya tejamkor havo-suv issiqlik nasoslari.",
    start_url: "/",
    display: "standalone",
    background_color: THEME_COLOR,
    theme_color: THEME_COLOR,
    icons: [
      {
        src: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
