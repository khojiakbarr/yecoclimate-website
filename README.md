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
| Forms | react-hook-form + zod, delivered to Telegram |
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
development; the contact form returns a handled error until Telegram is wired up.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap and JSON-LD |
| `TELEGRAM_BOT_TOKEN` | Bot token from @BotFather |
| `TELEGRAM_CHAT_ID` | Chat or group that receives the leads |

### Wiring up Telegram (about five minutes)

1. Message [@BotFather](https://t.me/BotFather) → `/newbot`, follow the prompts,
   copy the token.
2. Create a group for incoming leads (or use a direct chat) and add the bot to it.
3. Send any message in that chat, then open
   `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy
   `result[0].message.chat.id`. Group ids are negative — keep the minus sign.
4. Add both values in Vercel → Project → Settings → Environment Variables, then
   redeploy.

## Project layout

```
src/
├── app/[locale]/          # Localised routes — home, catalog, catalog/[category]
├── app/api/lead/          # Contact form → Telegram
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
- Telegram bot token and chat id
- The `yecoclimate.uz` domain

## Fonts

- **Unbounded** (headings) — Google Fonts, self-hosted via `next/font/google`
- **Muller Regular** (body) — client-supplied file in `src/fonts/`

Only the Regular weight of Muller was supplied, so body copy has no bold cut;
emphasis is carried by colour and size.
