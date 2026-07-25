"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { products } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function Products() {
  return (
    <section id="products" className="relative bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-maroon">
            Our trade
          </p>
          <h2 className="font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-ink md:text-5xl">
            Potatoes &amp; onions — built for the mandi.
          </h2>
          <p className="mt-4 max-w-2xl text-ink-muted md:text-lg">
            One focus: reliable wholesale supply for buyers and retailers across
            Sitamarhi and nearby markets.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="group relative overflow-hidden"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.titleEn}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                  <div
                    className="absolute left-0 top-0 h-full w-1.5"
                    style={{ background: product.accent }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="font-deva text-2xl font-semibold">
                      {product.titleHi}
                    </p>
                    <p className="font-display text-lg text-gold-soft">
                      {product.titleEn}
                    </p>
                    <p className="mt-3 max-h-0 overflow-hidden text-sm text-white/85 opacity-0 transition-all duration-500 group-hover:max-h-28 group-hover:opacity-100">
                      {product.blurb}
                    </p>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
