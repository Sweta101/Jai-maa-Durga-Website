"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { useSite } from "@/components/SiteProvider";

export function About() {
  const site = useSite();

  const pillars = [
    {
      titleHi: "थोक विक्रेता एवं कमीशन एजेन्ट्स",
      titleEn: "Wholesale & commission",
      body: site.taglineEn,
    },
    {
      titleHi: "आलू और प्याज",
      titleEn: "Potatoes & onions",
      body: site.taglineEn,
    },
    site.relatedFirmLabelHi
      ? {
          titleHi: "परिवार का व्यवसाय",
          titleEn: "Family business",
          body: `Owned by ${site.owner.nameEn}. Related firm: ${site.houseEn}.`,
        }
      : {
          titleHi: "स्थानीय थोक व्यापार",
          titleEn: "Local wholesale",
          body: `Owned by ${site.owner.nameEn}. Based in ${site.houseEn}.`,
        },
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-sand py-20 md:py-28">
      <div className="pointer-events-none absolute -right-20 top-10 size-72 rounded-full bg-gold/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 size-64 rounded-full bg-maroon/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-maroon">
            About us
          </p>
          <h2 className="font-deva mt-3 text-3xl font-bold text-maroon md:text-4xl">
            {site.nameHi}
          </h2>
          <p className="mt-2 max-w-2xl text-ink-muted md:text-lg">
            {site.relatedFirmLabelHi
              ? `${site.relatedFirmLabelHi}: ${site.houseHi}`
              : site.houseHi}
          </p>
        </Reveal>

        {/* Owner portrait - artistic feature */}
        <div className="mt-12 grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
          <Reveal>
            <div className="relative mx-auto w-full max-w-[320px]">
              <motion.div
                className="absolute -inset-4 rotate-2 bg-gradient-to-br from-gold/40 via-maroon/15 to-transparent"
                animate={{ rotate: [2, -1.5, 2] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="absolute -left-3 -top-3 h-16 w-16 border-l-2 border-t-2 border-gold" />
              <div className="absolute -bottom-3 -right-3 h-16 w-16 border-b-2 border-r-2 border-gold" />

              <motion.div
                className="relative aspect-[3/4] overflow-hidden bg-ink shadow-[0_28px_60px_rgba(28,20,16,0.22)]"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                <Image
                  src={site.owner.image}
                  alt={`${site.owner.nameEn} - Owner`}
                  fill
                  className="object-cover object-top"
                  sizes="320px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/75 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-paper">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold-soft">
                    {site.owner.roleEn}
                  </p>
                  <p className="font-deva mt-1 text-xl font-bold">
                    {site.owner.nameHi}
                  </p>
                  <p className="font-display text-sm text-gold-soft">
                    {site.owner.nameEn}
                  </p>
                </div>
              </motion.div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border-l-4 border-maroon pl-5">
              {site.relatedFirmLabelHi ? (
                <p className="text-xs uppercase tracking-[0.16em] text-ink-muted">
                  {site.relatedFirmLabelEn} · {site.relatedFirmLabelHi}
                </p>
              ) : null}
              <p
                className={`font-deva text-2xl font-semibold text-ink md:text-3xl ${
                  site.relatedFirmLabelHi ? "mt-2" : ""
                }`}
              >
                {site.houseHi}
              </p>
              <p className="mt-1 text-sm text-ink-muted">{site.houseEn}</p>

              <p className="font-deva mt-5 text-lg text-maroon">
                प्रो० / Owner - {site.owner.nameHi}
              </p>
              <p className="text-ink-muted">{site.owner.nameEn}</p>
              <p className="mt-2 text-sm text-ink-muted">
                दुकान नं. {site.shopNo} · {site.locations[0].addressHi}
              </p>
            </div>

            <p className="mt-6 text-ink-muted leading-relaxed">
              {site.taglineHi}. {site.taglineEn} - led by {site.owner.nameEn}.
            </p>

            <ul className="mt-8 space-y-5">
              {pillars.map((item) => (
                <li key={item.titleEn} className="border-l-2 border-gold pl-4">
                  <p className="font-semibold text-ink">{item.titleEn}</p>
                  <p className="font-deva text-sm text-maroon">{item.titleHi}</p>
                  <p className="mt-1 text-sm text-ink-muted">{item.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {site.aboutCardImage ? (
          <Reveal delay={0.12}>
            <div className="relative mx-auto mt-14 w-full max-w-3xl">
              <div className="absolute -inset-2 bg-gradient-to-br from-gold/40 via-maroon/10 to-transparent" />
              <Image
                src={site.aboutCardImage}
                alt={`${site.nameHi} and ${site.houseHi} business cards`}
                width={1200}
                height={700}
                className="relative w-full border border-gold/40 bg-paper object-contain p-3 shadow-[0_18px_40px_rgba(28,20,16,0.1)]"
              />
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
