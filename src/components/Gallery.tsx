"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useSite } from "@/components/SiteProvider";
import { cn } from "@/lib/utils";

const HOLD_MS = 2200;

export function Gallery() {
  const site = useSite();
  const gallery = site.gallery;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [step, setStep] = useState(216);

  useEffect(() => {
    const update = () => {
      setStep(window.matchMedia("(min-width: 768px)").matches ? 270 : 216);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (paused || lightbox !== null) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % gallery.length);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, [paused, lightbox, gallery.length]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((i) => (i === null ? i : (i + 1) % gallery.length));
      }
      if (e.key === "ArrowLeft") {
        setLightbox((i) =>
          i === null ? i : (i - 1 + gallery.length) % gallery.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [lightbox]);

  return (
    <section id="gallery" className="relative overflow-hidden bg-sand py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-maroon">
                Photo gallery
              </p>
              <h2 className="font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-ink md:text-5xl">
                From the mandi floor.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-2 border border-maroon/25 bg-paper px-4 py-2.5 text-sm font-semibold text-maroon transition hover:bg-maroon hover:text-paper"
            >
              {paused ? (
                <>
                  <Play className="size-4" /> Resume
                </>
              ) : (
                <>
                  <Pause className="size-4" /> Pause
                </>
              )}
            </button>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-10 md:mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-sand to-transparent md:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-sand to-transparent md:w-20" />

        <div className="overflow-hidden py-10 md:py-14">
          <motion.div
            className="flex items-center gap-4 px-[max(1rem,calc(50%-100px))] md:gap-5 md:px-[max(2rem,calc(50%-125px))]"
            animate={{ x: -active * step }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
          >
            {gallery.map((item, index) => {
              const isActive = index === active;
              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    setActive(index);
                    setLightbox(index);
                  }}
                  className={cn(
                    "relative h-[260px] w-[200px] shrink-0 border-0 bg-transparent p-0 outline-none md:h-[340px] md:w-[250px]",
                    isActive ? "z-10" : "z-0",
                  )}
                >
                  <motion.span
                    className="absolute inset-0 block overflow-hidden bg-sand [backface-visibility:hidden] [transform:translateZ(0)]"
                    animate={{
                      scale: isActive ? 1.08 : 0.92,
                      opacity: isActive ? 1 : 0.4,
                      y: isActive ? -10 : 6,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 160,
                      damping: 18,
                    }}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover"
                      sizes="250px"
                      priority={index < 3}
                    />
                  </motion.span>
                </button>
              );
            })}
          </motion.div>
        </div>

        <p className="px-5 text-center text-sm text-ink-muted md:text-base">
          {gallery[active]?.alt}
        </p>

        <div className="mt-5 flex justify-center gap-2">
          {gallery.map((item, index) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Show photo ${index + 1}`}
              onClick={() => {
                setActive(index);
                setPaused(true);
              }}
              className={cn(
                "h-1.5 rounded-full transition-all",
                index === active
                  ? "w-7 bg-maroon"
                  : "w-1.5 bg-maroon/25 hover:bg-maroon/50",
              )}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              aria-label="Close"
              className="absolute right-4 top-4 text-white/80 hover:text-white"
              onClick={() => setLightbox(null)}
            >
              <X className="size-7" />
            </button>

            <button
              type="button"
              aria-label="Previous"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white md:left-6"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((i) =>
                  i === null ? i : (i - 1 + gallery.length) % gallery.length,
                );
              }}
            >
              <ChevronLeft className="size-9" />
            </button>

            <motion.div
              key={gallery[lightbox].src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative max-h-[85vh] max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={gallery[lightbox].src}
                alt={gallery[lightbox].alt}
                width={1200}
                height={1600}
                className="max-h-[85vh] w-auto object-contain"
                sizes="90vw"
                priority
              />
              <p className="mt-3 text-center text-sm text-white/75">
                {gallery[lightbox].alt}
              </p>
              <button
                type="button"
                className="mx-auto mt-4 flex items-center gap-2 bg-gold px-4 py-2 text-sm font-bold text-maroon-deep"
                onClick={() => {
                  setLightbox(null);
                  setPaused(false);
                }}
              >
                <Play className="size-4" /> Keep moving
              </button>
            </motion.div>

            <button
              type="button"
              aria-label="Next"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white md:right-6"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((i) =>
                  i === null ? i : (i + 1) % gallery.length,
                );
              }}
            >
              <ChevronRight className="size-9" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
