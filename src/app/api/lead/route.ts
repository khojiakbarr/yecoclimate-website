import { NextResponse } from "next/server";

import { leadSchema } from "@/lib/lead-schema";
import { SITE_URL } from "@/config/site";

/**
 * Receives contact-form submissions and files them into amoCRM/Kommo as
 * unsorted form leads ("Неразобранное").
 *
 * The access token never reaches the browser: the form posts here and this
 * handler calls the amoCRM API server-side. Every other route on the site is
 * statically generated; this is the only dynamic endpoint.
 *
 * Required environment variables:
 * - `AMOCRM_BASE_URL`     — account origin, e.g. https://yecoclimate.amocrm.ru
 *                           (or .kommo.com)
 * - `AMOCRM_ACCESS_TOKEN` — long-lived token from the account's integration
 *                           settings
 * Optional:
 * - `AMOCRM_PIPELINE_ID`  — pipeline whose unsorted section receives the lead;
 *                           the account default when omitted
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

  const baseUrl = process.env.AMOCRM_BASE_URL?.replace(/\/$/, "");
  const accessToken = process.env.AMOCRM_ACCESS_TOKEN;
  const pipelineId = Number(process.env.AMOCRM_PIPELINE_ID) || undefined;

  if (!baseUrl || !accessToken) {
    console.error("amoCRM credentials are not configured");
    return NextResponse.json({ error: "not_configured" }, { status: 500 });
  }

  const { name, phone, message, locale } = parsed.data;

  // The message rides in the lead name: unsorted items cannot carry notes, and
  // custom field ids differ per account — the name is what sales reads first in
  // the unsorted list anyway.
  const leadName = [
    `Saytdan ariza — ${name}`,
    message ? message.slice(0, 120) : null,
  ]
    .filter(Boolean)
    .join(" · ");

  const body = [
    {
      source_name: "yecoclimate.uz",
      source_uid: "yecoclimate-website-contact-form",
      created_at: Math.floor(Date.now() / 1000),
      ...(pipelineId ? { pipeline_id: pipelineId } : {}),
      _embedded: {
        leads: [{ name: leadName }],
        contacts: [
          {
            name,
            custom_fields_values: [
              { field_code: "PHONE", values: [{ value: phone }] },
            ],
          },
        ],
      },
      metadata: {
        form_id: "contact",
        form_name: `Kontakt forma (${locale ?? "uz"})`,
        form_page: SITE_URL,
        ip: request.headers.get("x-forwarded-for")?.split(",")[0] ?? "0.0.0.0",
        form_sent_at: Math.floor(Date.now() / 1000),
        referer: request.headers.get("referer") ?? SITE_URL,
      },
    },
  ];

  try {
    const response = await fetch(`${baseUrl}/api/v4/leads/unsorted/forms`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      console.error("amoCRM rejected the lead", response.status, await response.text());
      return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
    }
  } catch (error) {
    console.error("Could not reach the amoCRM API", error);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
