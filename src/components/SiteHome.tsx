"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Products } from "@/components/Products";
import { Gallery } from "@/components/Gallery";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SiteProvider } from "@/components/SiteProvider";
import type { SiteContent } from "@/lib/site-types";

export function SiteHome({ site }: { site: SiteContent }) {
  return (
    <SiteProvider site={site}>
      <div data-theme={site.id} className="flex min-h-full flex-1 flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <Products />
          <Gallery />
          <About />
          <Contact />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </SiteProvider>
  );
}
