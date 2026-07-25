"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/utils";
import { GoogleMapsIcon } from "@/components/GoogleMapsIcon";
import { InstagramIcon } from "@/components/InstagramIcon";
import { useSite } from "@/components/SiteProvider";

export function Hero() {
  const site = useSite();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);
  const owner = site.owner;

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src={site.heroImage}
          alt={`${site.nameHi} - wholesale potatoes and onions`}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-r from-maroon-deep/92 via-maroon-deep/72 to-navy/55" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(201,162,39,0.22),transparent_45%)]" />
      <div className="grain absolute inset-0" />

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-36 md:justify-center md:px-8 md:pb-20 md:pt-32"
      >
        <div className="grid items-end gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="font-deva mb-3 flex items-center gap-3 text-sm tracking-[0.2em] text-gold-soft md:text-base"
            >
              <span className="h-px w-8 bg-gold/70" aria-hidden />
              {site.blessingHi}
              <span className="h-px w-8 bg-gold/70" aria-hidden />
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08 }}
              className="font-deva overflow-visible text-[clamp(2.4rem,7vw,4.6rem)] font-bold leading-[1.35] text-white"
            >
              <span className="text-shimmer">{site.nameHi}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="font-deva mt-4 text-lg font-bold leading-snug tracking-wide text-white md:text-2xl"
            >
              {site.relatedFirmLabelHi ? (
                <>
                  <span className="text-gold-bright drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)]">
                    {site.relatedFirmLabelHi}
                  </span>
                  <span className="text-white/90"> - </span>
                </>
              ) : null}
              <span className="text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)]">
                {site.houseHi}
              </span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
            >
              {site.taglineEn}. {site.locations[0].detailHi || site.houseEn}.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-3 font-deva text-sm text-gold-soft"
            >
              प्रो० - {site.owner.nameHi} ({site.owner.nameEn})
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={whatsappLink(
                  owner.phone,
                  `Namaste, I need wholesale rates from ${site.nameEn}.`,
                  owner.countryCode,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gold px-5 py-3.5 text-sm font-bold text-maroon-deep transition hover:bg-gold-bright"
              >
                <MessageCircle className="size-4" />
                Get today&apos;s rates
              </a>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/35 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-gold/60 hover:bg-white/10"
              >
                <GoogleMapsIcon className="size-5" />
                Shop on Maps
              </a>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/35 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#fd1d1d]/60 hover:bg-white/10"
              >
                <InstagramIcon className="size-5" />
                Instagram
              </a>
            </motion.div>

            <motion.a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.8 }}
              className="mt-6 inline-flex items-start gap-2 text-sm text-white/70 transition hover:text-gold-soft"
            >
              <GoogleMapsIcon className="mt-0.5 size-5 shrink-0" />
              <span>{site.locations[0].addressEn}</span>
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mx-auto w-full max-w-[280px] md:max-w-[340px]"
          >
            <div className="float-soft relative aspect-square">
              <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-gold/40 via-transparent to-maroon-soft/30 blur-md" />
              <Image
                src={site.logoImage}
                alt={`${site.nameEn} logo`}
                fill
                className="rounded-full object-cover gold-frame"
                sizes="340px"
                priority
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-paper to-transparent" />
    </section>
  );
}
