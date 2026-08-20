# Deploying yecoclimate.uz

## Where things stand

Verified 2026-08-01:

| Thing | State |
| --- | --- |
| Vercel project | `team-gobuy/yecoclimate-website`, live at `yecoclimate-website.vercel.app` |
| GitHub integration | Connected — `main` deploys to production, `khojiakbar` to preview |
| `NEXT_PUBLIC_SITE_URL` | Set to `https://yecoclimate.uz` for all three environments |
| Domain in Vercel | `yecoclimate.uz` and `www.yecoclimate.uz` both added to the project |
| Domain at the registrar | ahost.uz — **awaiting activation by the .UZ registry** (moderated Mon–Fri) |
| Nameservers | Set to Cloudflare (`savanna` / `yichun`) at ahost; whois still shows `NS1–NS8.UZ` |
| Cloudflare zone | Status **pending** until the registry activates and the change propagates |
| DNS records | Created — `A` on the apex and `www`, both `76.76.21.21`, proxy off |
| amoCRM | **Configured** — long-lived token (expires 2031-08-19) in production env; verified end-to-end |

Cloudflare already answers correctly for the zone:

```bash
dig +short A yecoclimate.uz @savanna.ns.cloudflare.com
```

returns `76.76.21.21`, while the same query against a public resolver returns
nothing — the registry has not delegated the domain yet. Nothing else needs
doing on the DNS side; it starts resolving on its own once that clears.

## Deploying

Pushing to `main` deploys to production; pushing any other branch produces a
preview URL. Nothing else is needed.

To deploy by hand from a working copy:

```bash
npx vercel deploy --prod
```

## Remaining steps

### 1. Wait for the .UZ registry

ahost.uz shows "Доменное имя ожидает активацию". The registry moderates during
business hours, Monday to Friday, so nothing below resolves until that clears.

### 2. DNS records — done

| Type | Name | Content | Proxy |
| --- | --- | --- | --- |
| A | `yecoclimate.uz` | `76.76.21.21` | DNS only |
| A | `www.yecoclimate.uz` | `76.76.21.21` | DNS only |

The proxy stays off (grey cloud). With it on, Cloudflare terminates TLS itself
and Vercel cannot issue or renew its certificate — the symptom is a redirect
loop or a certificate warning. With it off, Cloudflare is only a DNS host here;
Vercel's own edge network serves the site.

Zone id: `11079ee487ecd548f9355c764ea32893`

Note for later: the Workers OAuth token that `wrangler` stores **cannot** write
DNS records — it is scoped to Workers and returns `Authentication error` on the
DNS endpoints. Record changes need the dashboard or an API token with
`Zone → DNS → Edit` plus `Zone → Zone → Read`.

### 3. Verify

```bash
npx vercel domains inspect yecoclimate.uz
```

```bash
dig +short NS yecoclimate.uz && dig +short yecoclimate.uz
```

The first command should report a valid configuration; the second should list
the two Cloudflare nameservers and then Vercel's A record.

### 4. amoCRM — done

The integration "YECO Climate sayt formasi" exists in the yeco.amocrm.ru
account (external integration, no widget). Its long-lived token expires
2031-08-19 and lives in the production env as `AMOCRM_ACCESS_TOKEN`, with
`AMOCRM_BASE_URL=https://yeco.amocrm.ru`. Only production files leads —
preview deployments answer `not_configured`.

To rotate: amoМаркет → Установленные → the integration → Ключи и доступы →
Сгенерировать токен, then update the env and redeploy.

### 5. Fill in the contact details

Street address, e-mail and opening hours are still `null` in
`src/config/contacts.ts`. The UI and the LocalBusiness structured data omit them
until they are set, so nothing is broken — but the address block and the map link
are thinner than they should be.
