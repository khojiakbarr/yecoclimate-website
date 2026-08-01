import { NextResponse } from "next/server";

import { leadSchema } from "@/lib/lead-schema";

/**
 * Receives contact-form submissions and forwards them to Telegram.
 *
 * The bot token never reaches the browser: the form posts here and this handler
 * calls the Telegram Bot API server-side. Every other route on the site is
 * statically generated; this is the only dynamic endpoint.
 *
 * Required environment variables:
 * - `TELEGRAM_BOT_TOKEN` — token from @BotFather
 * - `TELEGRAM_CHAT_ID`   — chat or group that should receive the leads
 */
export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "validation_failed", issues: parsed.error.issues },
      { status: 422 },
    );
  }

  // Honeypot hit: accept silently so bots get no signal that they were caught.
  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error("Telegram credentials are not configured");
    return NextResponse.json({ error: "not_configured" }, { status: 500 });
  }

  const { name, phone, message, locale } = parsed.data;
  const text = [
    "🔔 <b>Yangi ariza — yecoclimate.uz</b>",
    "",
    `👤 <b>Ism:</b> ${escapeHtml(name)}`,
    `📞 <b>Telefon:</b> ${escapeHtml(phone)}`,
    message ? `💬 <b>Xabar:</b> ${escapeHtml(message)}` : null,
    locale ? `🌐 <b>Til:</b> ${escapeHtml(locale)}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      },
    );

    if (!response.ok) {
      console.error("Telegram API rejected the message", await response.text());
      return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
    }
  } catch (error) {
    console.error("Could not reach the Telegram API", error);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

/** Escapes the four characters Telegram's HTML parse mode treats as markup. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
