"use client";

import Image from "next/image";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { business } from "@/lib/content";
import { formatPhone, telLink, whatsappLink } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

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
              <div className="relative size-20 overflow-hidden ring-2 ring-gold/70 md:size-24">
                <Image
                  src={business.owner.image}
                  alt={business.owner.nameEn}
                  fill
                  className="object-cover object-top"
                  sizes="96px"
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
              <article className="border border-gold/25 bg-white/5 p-6 backdrop-blur-sm transition hover:border-gold/50 hover:bg-white/8">
                <div className="flex items-start gap-4">
                  {person.isOwner ? (
                    <div className="relative size-14 shrink-0 overflow-hidden ring-1 ring-gold/50">
                      <Image
                        src={business.owner.image}
                        alt=""
                        fill
                        className="object-cover object-top"
                        sizes="56px"
                      />
                    </div>
                  ) : null}
                  <div>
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
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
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
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {business.locations.map((loc, i) => {
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.mapQuery)}`;
            return (
              <Reveal key={loc.id} delay={0.1 + i * 0.06}>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full items-start gap-3 border border-gold/20 bg-black/20 p-5 transition hover:border-gold/45"
                >
                  <MapPin className="mt-1 size-5 shrink-0 text-gold" />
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
