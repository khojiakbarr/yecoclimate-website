import { z } from "zod";

/** Accepts +998 90 123 45 67 and the usual spacing/dash variations. */
const PHONE_PATTERN = /^\+?[\d\s()-]{9,20}$/;

/**
 * Validation schema for the contact form.
 *
 * Shared by the client form and the API route so both sides agree on what a valid
 * lead looks like. Error messages are translation keys, resolved for display by
 * whichever side is rendering.
 */
export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "nameRequired")
    .min(2, "nameTooShort")
    .max(80, "nameTooShort"),
  phone: z
    .string()
    .trim()
    .min(1, "phoneRequired")
    .regex(PHONE_PATTERN, "phoneInvalid"),
  message: z.string().trim().max(1000, "messageTooLong").optional(),
  /** Locale the visitor was browsing in, included in the Telegram notification. */
  locale: z.string().max(5).optional(),
  /** Honeypot: real visitors never fill this hidden field. */
  company: z.string().max(0).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
