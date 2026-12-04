"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { CaretDown, Phone } from "@phosphor-icons/react";
import type { ImageMap, SiteImage } from "@/content/image-map";
import { chapterOf, contact, copy, eventTypes } from "@/content/site";
import { buildInquiryText, isIndianMobile, whatsappUrl } from "@/lib/whatsapp";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { Button } from "@/components/ui/Button";

type Errors = Partial<Record<"name" | "phone", string>>;

/** ५ Your story. Builds a WhatsApp message; nothing is sent to or stored on this site. */
export function Inquiry({ img }: { img: ImageMap }) {
  const images = img as Record<string, SiteImage>;
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const bokeh = images["ai-bokeh-lights"];
  const petals = images["ai-marigold-petals"];

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = {
      name: String(f.get("name") ?? ""),
      phone: String(f.get("phone") ?? ""),
      type: String(f.get("type") ?? eventTypes[0]),
      date: String(f.get("date") ?? ""),
      venue: String(f.get("venue") ?? ""),
      message: String(f.get("message") ?? ""),
    };
    const next: Errors = {};
    if (!data.name.trim()) next.name = "Please add your name.";
    if (!isIndianMobile(data.phone)) next.phone = "Please add a 10-digit mobile number, e.g. 98765 43210.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = e.currentTarget.querySelector<HTMLInputElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }
    window.open(whatsappUrl(buildInquiryText(data)), "_blank", "noopener,noreferrer");
  }

  // Field borders at bone/40 read 3.3:1 against the field (the hairline token, 1.4:1, was
  // too faint to find the fields by: WCAG 1.4.11). The ring keys on :focus-within: Chrome
  // focuses a date field's inner parts, and coming back to it with Shift+Tab neither
  // :focus nor :focus-visible matched, so it showed no ring. Only the border transitions
  // (a transitioned outline colour started from the text colour).
  const field =
    "mt-2 block w-full rounded-[14px] border border-bone/40 bg-ink-2/80 px-4 py-3 text-bone placeholder:text-smoke/70 transition-[border-color] duration-150 focus-within:border-haldi/70 focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-haldi";

  return (
    <section id="contact" aria-labelledby="contact-title" className="grain relative isolate overflow-clip px-gutter py-section">
      {bokeh ? (
        <Image src={bokeh.src} alt="" fill sizes="100vw" aria-hidden className="-z-10 object-cover opacity-25" />
      ) : null}
      {petals ? (
        <Image
          src={petals.src}
          alt=""
          width={petals.width}
          height={petals.height}
          sizes="30vw"
          aria-hidden
          className="pointer-events-none absolute top-0 right-0 -z-10 hidden h-full w-auto opacity-40 mix-blend-screen [mask-image:linear-gradient(to_left,black_15%,transparent_75%)] lg:block"
        />
      ) : null}

      <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ChapterHeading id="contact-title" chapter={{ ...chapterOf("contact"), title: copy.inquiry.title }} />
          <p className="mt-4 text-lead text-bone/85">{copy.inquiry.lead}</p>

          <form noValidate onSubmit={onSubmit} className="mt-10 grid gap-5 sm:grid-cols-2" aria-describedby={`${uid}-note`}>
            {/* Errors sit outside the labels, so a field's name is only its label (the error
                is its description); the asterisk is visual, `required` says it to AT. */}
            <div>
              <label className="block">
                <span className="text-sm text-bone/85">
                  Your name <span aria-hidden>*</span>
                </span>
                <input
                  name="name"
                  autoComplete="name"
                  required
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? `${uid}-name-err` : undefined}
                  className={field}
                />
              </label>
              {errors.name && (
                <span id={`${uid}-name-err`} role="alert" className="mt-1 block text-sm text-sindoor-soft">
                  {errors.name}
                </span>
              )}
            </div>
            <div>
              <label className="block">
                <span className="text-sm text-bone/85">
                  Mobile number <span aria-hidden>*</span>
                </span>
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
                  className={field}
                />
              </label>
              {errors.phone && (
                <span id={`${uid}-phone-err`} role="alert" className="mt-1 block text-sm text-sindoor-soft">
                  {errors.phone}
                </span>
              )}
            </div>
            <label>
              <span className="text-sm text-bone/85">Event</span>
              <span className="relative block">
                <select name="type" className={`${field} appearance-none pr-10`} defaultValue={eventTypes[0]}>
                  {eventTypes.map((t) => (
                    <option key={t} value={t} className="bg-ink-2">
                      {t}
                    </option>
                  ))}
                </select>
                <CaretDown aria-hidden weight="light" className="pointer-events-none absolute top-1/2 right-4 mt-1 size-4 -translate-y-1/2 text-bone/70" />
              </span>
            </label>
            <label>
              <span className="text-sm text-bone/85">Date (optional)</span>
              <input name="date" type="date" className={`${field} [color-scheme:dark]`} />
            </label>
            <label className="sm:col-span-2">
              <span className="text-sm text-bone/85">City or venue</span>
              <input name="venue" autoComplete="address-level2" className={field} />
            </label>
            <label className="sm:col-span-2">
              <span className="text-sm text-bone/85">Anything else</span>
              <textarea name="message" rows={4} className={`${field} resize-y`} />
            </label>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <Button type="submit">{copy.inquiry.submit}</Button>
              <p id={`${uid}-note`} className="max-w-[44ch] text-sm text-smoke">
                {copy.inquiry.note}
              </p>
            </div>
          </form>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9" aria-label={copy.inquiry.direct}>
          <p className="caption text-smoke">{copy.inquiry.direct}</p>
          <ul className="mt-6 grid gap-3">
            <li>
              <a
                href={whatsappUrl("Hi Stories By Krishna!")}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex min-h-14 items-center gap-4 rounded-full px-5 transition-colors hover:bg-ink-2"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brands/whatsapp.svg" alt="" width={24} height={24} className="size-6" loading="lazy" />
                <span>WhatsApp</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={contact.tel} className="glass flex min-h-14 items-center gap-4 rounded-full px-5 transition-colors hover:bg-ink-2">
                <Phone weight="light" className="size-6 text-bone" aria-hidden />
                <span className="tabular">{contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={contact.instagramDm}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex min-h-14 items-center gap-4 rounded-full px-5 transition-colors hover:bg-ink-2"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brands/instagram.svg" alt="" width={24} height={24} className="size-6" loading="lazy" />
                <span>Message on Instagram</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
