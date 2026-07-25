"use client";

import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { business } from "@/lib/content";
import { formatPhone, telLink, whatsappLink } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";
import { GoogleMapsIcon } from "@/components/GoogleMapsIcon";

export function Contact() {
  return (
    <section id="contact" className="relative bg-maroon-deep py-20 text-paper md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(201,162,39,0.18),transparent_40%)]" />
      <div className="ornament-line absolute inset-x-0 top-0 opacity-60" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Contact
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold md:text-5xl">
                Get in touch
              </h2>
              <p className="font-deva mt-3 text-lg text-gold-soft">
                {business.nameHi}
              </p>
              <p className="mt-1 text-sm text-white/75">
                {business.relatedFirmLabelHi}: {business.houseHi}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-24 w-20 shrink-0 overflow-hidden ring-2 ring-gold/70">
                <Image
                  src={business.owner.image}
                  alt={business.owner.nameEn}
                  width={80}
                  height={96}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-gold">
                  {business.owner.roleEn}
                </p>
                <p className="font-deva text-lg font-semibold">
                  {business.owner.nameHi}
                </p>
                <p className="text-sm text-white/70">{business.owner.nameEn}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {business.contacts.map((person, i) => (
            <Reveal key={`${person.phone}-${person.countryCode}`} delay={i * 0.06}>
              <article className="border border-gold/25 bg-white/5 p-5 backdrop-blur-sm transition hover:border-gold/50 hover:bg-white/8 md:p-6">
                <div className="flex gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs uppercase tracking-[0.18em] text-gold">
                      {person.roleEn}
                      {person.isOwner ? " · Owner" : ""}
                    </p>
                    <h3 className="font-deva mt-2 text-xl font-semibold">
                      {person.nameHi}
                    </h3>
                    <p className="text-sm text-white/70">{person.nameEn}</p>
                    <p className="mt-1 text-xs text-white/55">
                      {person.countryLabel}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={telLink(person.phone, person.countryCode)}
                        className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-sm font-semibold transition hover:border-gold hover:text-gold"
                      >
                        <Phone className="size-4" />
                        {formatPhone(person.phone, person.countryCode)}
                      </a>
                      <a
                        href={whatsappLink(
                          person.phone,
                          `Namaste, I want to enquire about wholesale rates at ${business.nameEn}.`,
                          person.countryCode,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-leaf px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                      >
                        <MessageCircle className="size-4" />
                        WhatsApp
                      </a>
                    </div>
                  </div>

                  {person.image ? (
                    <div className="relative h-[140px] w-[110px] shrink-0 overflow-hidden ring-2 ring-gold/60 md:h-[160px] md:w-[120px]">
                      <Image
                        src={person.image}
                        alt={person.nameEn}
                        width={120}
                        height={160}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex items-center gap-4 border border-white/15 bg-white px-5 py-4 text-ink transition hover:bg-[#f8f9fa]"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#e8f0fe]">
              <GoogleMapsIcon className="size-7" />
            </span>
            <span className="min-w-0 flex-1 text-left">
              <span className="block text-sm font-bold text-[#1a73e8]">
                Open in Google Maps
              </span>
              <span className="font-deva mt-0.5 block text-sm text-ink-muted">
                दुकान नं. {business.shopNo} · {business.locations[0].addressHi}
              </span>
            </span>
            <span className="shrink-0 text-xs font-semibold uppercase tracking-wide text-[#1a73e8]">
              Go →
            </span>
          </a>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {business.locations.map((loc, i) => {
            const mapsUrl =
              loc.mapsUrl ||
              `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.mapQuery)}`;
            return (
              <Reveal key={loc.id} delay={0.1 + i * 0.06}>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full items-start gap-3 border border-gold/20 bg-black/20 p-5 transition hover:border-gold/45"
                >
                  <GoogleMapsIcon className="mt-0.5 size-6 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold">
                      {loc.labelEn}
                    </p>
                    <p className="font-deva mt-1 text-lg">{loc.addressHi}</p>
                    <p className="mt-1 text-sm text-white/70">{loc.addressEn}</p>
                    {loc.detailHi ? (
                      <p className="mt-2 text-sm font-semibold text-gold">
                        {loc.detailHi}
                      </p>
                    ) : null}
                    <p className="mt-3 text-sm font-semibold text-[#8ab4f8]">
                      Google Maps में खोलें
                    </p>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
