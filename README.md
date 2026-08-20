# YECO CLIMATE — website

Marketing site and product catalogue for [@yecoclimate](https://instagram.com/yecoclimate/),
a Tashkent-based supplier of air-to-water heat pumps.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, fully static) |
| Styling | Tailwind CSS v4 with design tokens in `globals.css` |
| i18n | `next-intl` — Uzbek (default, no prefix), Russian (`/ru`), English (`/en`) |
| Animation | GSAP + ScrollTrigger (no scroll smoother) |
| Forms | react-hook-form + zod, filed into amoCRM as unsorted leads |
| Hosting | Vercel |

Every page is pre-rendered: 3 locales × (home + catalogue index + 5 category
pages). The only server-side route is `POST /api/lead`.

## Running it

```bash
npm install
npm run dev
```

Production check:

```bash
npm run build && npm run start
```

## Environment

Copy `.env.example` to `.env.local` and fill it in. Nothing is required for local
development; the contact form returns a handled error until the CRM is wired up.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap and JSON-LD |
| `AMOCRM_BASE_URL` | Account origin, e.g. `https://<subdomain>.amocrm.ru` |
| `AMOCRM_ACCESS_TOKEN` | Long-lived token from the account's integration settings |
| `AMOCRM_PIPELINE_ID` | Optional — pipeline whose unsorted section receives the lead |

### Wiring up amoCRM (about five minutes)

1. In the amoCRM account: Настройки → Интеграции → создать интеграцию, and issue
   a long-lived token (долгосрочный токен) for it.
2. Set `AMOCRM_BASE_URL` to the account origin (the address you see in the
   browser, without any path).
3. Add both values in Vercel → Project → Settings → Environment Variables, then
   redeploy.
4. Submissions land in **Неразобранное** as form leads, with the contact's name
   and phone attached; the visitor's message rides in the lead name.

## Project layout

```
src/
├── app/[locale]/          # Localised routes — home, catalog, catalog/[category]
├── app/api/lead/          # Contact form → amoCRM
├── components/
│   ├── catalog/           # Spec table
│   ├── layout/            # Header, footer, language switcher
│   ├── motion/            # Preloader
│   ├── sections/          # Landing sections
│   ├── seo/               # JSON-LD builders
│   ├── theme/             # Dark/light provider and toggle
│   └── ui/                # Button, field, icon, logo, product image, section
├── config/                # Site constants and contact details
├── data/                  # Product catalogue and its types
├── hooks/                 # useReveal
├── i18n/                  # Locale routing and request config
└── lib/                   # Fonts, metadata builder, motion helpers, lead schema
messages/                  # uz.json, ru.json, en.json
public/catalog/            # Original Russian PDF catalogues (downloadable)
```

## Catalogue data

`src/data/catalog.ts` holds every specification, transcribed from the client's two
official PDF catalogues. Values are language-neutral; only the row and group
labels are translated (`specs.*` in the message files).

A few packaging dimensions are misprinted in the source PDFs — for example the
100 L buffer tank reads `550×550×112` and the 400 L reads `790×790×169`. They are
reproduced exactly as printed rather than silently corrected; confirm the intended
values with the client before changing them.

## Still to supply

- Street address, e-mail and opening hours — `src/config/contacts.ts` (currently
  `null`, and both the UI and the LocalBusiness schema omit them until filled in)
- amoCRM base URL and long-lived token
- The `yecoclimate.uz` domain

## Fonts

- **Unbounded** (headings) — Google Fonts, self-hosted via `next/font/google`
- **Muller Regular** (body) — client-supplied file in `src/fonts/`

Only the Regular weight of Muller was supplied, so body copy has no bold cut;
emphasis is carried by colour and size.
