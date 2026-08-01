# Deploying yecoclimate.uz

Current state, verified 2026-08-01:

| Thing | State |
| --- | --- |
| Domain `yecoclimate.uz` | Registered; whois still shows the registry nameservers (`NS1–NS8.UZ`) |
| Cloudflare zone | Exists, status **pending** — waiting on the nameserver change |
| Cloudflare nameservers assigned | `savanna.ns.cloudflare.com`, `yichun.ns.cloudflare.com` |
| Vercel | Not connected yet |

The three steps below have to happen in this order: Vercel hands you the DNS
values, Cloudflare serves them, and Cloudflare only serves anything once the
registrar points at it.

## 1. Create the Vercel project

Import `khojiakbarr/yecoclimate-website` at
[vercel.com/new](https://vercel.com/new). Vercel detects Next.js — no build
configuration is needed.

Set these environment variables (Settings → Environment Variables), for
Production and Preview:

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://yecoclimate.uz` |
| `TELEGRAM_BOT_TOKEN` | from @BotFather — see README |
| `TELEGRAM_CHAT_ID` | the chat that receives the leads |

Redeploy after adding them: `NEXT_PUBLIC_SITE_URL` is inlined at build time, so
a deploy made before it is set will carry the fallback origin.

## 2. Add the domain in Vercel

Settings → Domains → add `yecoclimate.uz`. Accept the prompt to add `www` as
well, so both resolve and one redirects to the other.

Vercel then shows the exact records to create. Copy them from that screen rather
than from any guide — the CNAME target is **generated per project** (it looks
like `d1d4fc829fe7bc7c.vercel-dns-017.com`), so a value copied from elsewhere
will not verify.

## 3. Point DNS at Vercel

Two things happen here, and both are needed.

### 3a. Nameservers at the .uz registrar

The zone is `pending` because `yecoclimate.uz` still uses the registry's
nameservers. In your registrar's control panel, replace them with:

```
savanna.ns.cloudflare.com
yichun.ns.cloudflare.com
```

Propagation for `.uz` usually takes a few hours. The Cloudflare zone flips to
`active` on its own once it sees the change.

### 3b. Records in Cloudflare

Add what Vercel gave you in step 2 — an `A` record on the apex and a `CNAME` on
`www`.

**Set both to "DNS only" (grey cloud), not proxied.** With the orange cloud on,
Cloudflare terminates TLS itself and Vercel cannot issue or renew its
certificate, which shows up as a redirect loop or a certificate error. If you
later want Cloudflare's proxy in front, switch SSL/TLS to **Full (strict)**
first and confirm Vercel's certificate has been issued.

## Verifying

```bash
dig +short NS yecoclimate.uz
```

```bash
dig +short yecoclimate.uz
```

The first should list the two Cloudflare nameservers; the second should return
Vercel's A record. Vercel's Domains page shows a green "Valid Configuration"
once it agrees.

Then check the site itself: `/` in Uzbek, `/ru`, `/en`, a catalogue page, and
submit the contact form once to confirm the lead reaches Telegram.

## Notes

- Everything except `POST /api/lead` is statically generated, so the Hobby plan
  is sufficient; the form is the only function invocation.
- `wrangler` on this machine is authenticated to the Cloudflare account
  (chinozbekov09@gmail.com) but its token is Workers-scoped — it can read zones
  and cannot write DNS records. Managing records needs the dashboard or an API
  token with `Zone → DNS → Edit`.
