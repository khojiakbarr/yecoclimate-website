"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { TextAreaField, TextField } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeading } from "@/components/ui/section";
import { CONTACTS } from "@/config/contacts";
import { useReveal } from "@/hooks/use-reveal";
import { leadSchema, type LeadInput } from "@/lib/lead-schema";

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Lead capture form plus the direct contact channels.
 *
 * Submissions post to `/api/lead`, which forwards them to Telegram. All four
 * async states are handled: idle, submitting, success and error.
 */
export function Contact() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");
  const sectionRef = useReveal<HTMLDivElement>({ stagger: 0.1 });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: { name: "", phone: "", message: "", company: "" },
  });

  async function onSubmit(values: LeadInput) {
    setStatus("submitting");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });

      if (!response.ok) throw new Error("request_failed");

      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  /** Resolves a zod error key into the translated message. */
  function messageFor(key?: string) {
    return key ? t(`form.errors.${key}`) : undefined;
  }

  return (
    <div ref={sectionRef}>
      <Section id="contact" className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="flex flex-col gap-8">
            <SectionHeading
              eyebrow={t("eyebrow")}
              title={t("title")}
              lead={t("lead")}
              align="left"
            />

            <ul className="flex flex-col gap-3" data-reveal>
              <ContactRow
                icon="phone"
                label={t("channels.phone")}
                value={CONTACTS.phonePrimary.display}
                href={CONTACTS.phonePrimary.href}
              />
              <ContactRow
                icon="phone"
                label={t("channels.office")}
                value={CONTACTS.phoneOffice.display}
                href={CONTACTS.phoneOffice.href}
              />
              <ContactRow
                icon="arrow"
                label={t("channels.telegram")}
                value={CONTACTS.telegram.handle}
                href={CONTACTS.telegram.href}
                external
              />
              <ContactRow
                icon="arrow"
                label={t("channels.instagram")}
                value={CONTACTS.instagram.handle}
                href={CONTACTS.instagram.href}
                external
              />
              <ContactRow
                icon="arrow"
                label={t("channels.addressTashkent")}
                value={t("channels.addressTashkentValue")}
                href={CONTACTS.locations.tashkent.maps}
                external
              />
              <ContactRow
                icon="arrow"
                label={t("channels.addressAndijon")}
                value={t("channels.addressAndijonValue")}
                href={CONTACTS.locations.andijon.maps}
                external
              />
            </ul>
          </div>

          {/* Both columns stretch to the taller one; without this the form card
              ran out of content partway down and left the rest of it empty. */}
          <div className="surface-card flex flex-col p-6 sm:p-8" data-reveal>
            {status === "success" ? (
              <div className="flex min-h-[24rem] flex-1 flex-col items-center justify-center gap-4 text-center">
                <span className="grid size-14 place-items-center rounded-full bg-brand-500/15 text-brand-400">
                  <Icon name="check" className="size-7" strokeWidth={2} />
                </span>
                <h3 className="text-xl">{t("form.successTitle")}</h3>
                <p className="max-w-sm text-sm leading-relaxed text-content-muted">
                  {t("form.successText")}
                </p>
                <Button
                  variant="secondary"
                  onClick={() => setStatus("idle")}
                  className="mt-2"
                >
                  {t("form.sendAnother")}
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="flex flex-1 flex-col gap-5"
              >
                <TextField
                  id="lead-name"
                  label={t("form.name")}
                  placeholder={t("form.namePlaceholder")}
                  autoComplete="name"
                  error={messageFor(errors.name?.message)}
                  {...register("name")}
                />
                <TextField
                  id="lead-phone"
                  type="tel"
                  inputMode="tel"
                  label={t("form.phone")}
                  placeholder={t("form.phonePlaceholder")}
                  autoComplete="tel"
                  error={messageFor(errors.phone?.message)}
                  {...register("phone")}
                />
                <TextAreaField
                  id="lead-message"
                  grow
                  label={t("form.message")}
                  hint={t("form.optional")}
                  placeholder={t("form.messagePlaceholder")}
                  error={messageFor(errors.message?.message)}
                  {...register("message")}
                />

                {/* Honeypot — hidden from people, tempting to bots. */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="sr-only"
                  {...register("company")}
                />

                {status === "error" ? (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-400/40 bg-red-500/8 p-4"
                  >
                    <p className="text-sm font-semibold text-red-300">
                      {t("form.errorTitle")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-content-muted">
                      {t("form.errorText")}
                    </p>
                  </div>
                ) : null}

                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "submitting"}
                  className="w-full"
                >
                  {status === "submitting" ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                      />
                      {t("form.submitting")}
                    </>
                  ) : (
                    t("form.submit")
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}

/** One row in the direct-contact list. */
function ContactRow({
  icon,
  label,
  value,
  href,
  external = false,
}: {
  icon: "phone" | "arrow";
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external
          ? { target: "_blank", rel: "noreferrer noopener" }
          : undefined)}
        className="group flex items-center gap-4 rounded-xl border border-line bg-surface-elevated px-5 py-4 transition-colors duration-200 hover:border-brand-400/60"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-500/12 text-brand-400">
          <Icon name={icon} className="size-4" />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-xs uppercase tracking-wide text-content-subtle">
            {label}
          </span>
          <span className="truncate text-base text-content transition-colors group-hover:text-brand-400">
            {value}
          </span>
        </span>
      </a>
    </li>
  );
}
