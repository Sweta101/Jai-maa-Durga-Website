"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { cn, whatsappLink } from "@/lib/utils";
import { InstagramIcon } from "@/components/InstagramIcon";
import { TrustMarquee } from "@/components/TrustMarquee";
import { useSite } from "@/components/SiteProvider";

export function Navbar() {
  const site = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const owner = site.owner;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <TrustMarquee />
      <div
        className={cn(
          "transition-all duration-500",
          scrolled
            ? "bg-paper/90 shadow-[0_10px_40px_rgba(28,20,16,0.08)] backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <Image
              src={site.logoImage}
              alt={site.nameEn}
              width={48}
              height={48}
              className="size-11 shrink-0 rounded-full object-cover object-top ring-2 ring-gold/70"
              priority
            />
            <div className="min-w-0 leading-tight">
              <p
                className={cn(
                  "font-deva truncate text-base font-semibold tracking-wide md:text-lg",
                  scrolled ? "text-maroon" : "text-gold-soft",
                )}
              >
                {site.shortNameHi}
              </p>
              <p
                className={cn(
                  "hidden truncate text-[11px] tracking-[0.06em] sm:block",
                  scrolled ? "text-ink-muted" : "text-white/70",
                )}
              >
                {site.nameEn}
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-5 lg:flex">
            {site.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors",
                  scrolled
                    ? "text-ink-muted hover:text-maroon"
                    : "text-white/85 hover:text-gold-soft",
                )}
              >
                {link.label}
              </a>
            ))}
            <Link
              href={site.sisterPath}
              className={cn(
                "text-sm font-semibold transition-colors",
                scrolled
                  ? "text-maroon hover:text-maroon-soft"
                  : "text-gold-soft hover:text-white",
              )}
            >
              {site.id === "india" ? "Nepal" : "India"}
            </Link>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={cn(
                "transition-colors",
                scrolled
                  ? "text-ink-muted hover:text-maroon"
                  : "text-white/85 hover:text-gold-soft",
              )}
            >
              <InstagramIcon className="size-5" />
            </a>
            <a
              href={whatsappLink(
                owner.phone,
                `Namaste, I want wholesale rates from ${site.nameEn}.`,
                owner.countryCode,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-maroon px-4 py-2.5 text-sm font-semibold text-paper transition hover:bg-maroon-soft"
            >
              <Phone className="size-4" />
              WhatsApp
            </a>
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn("lg:hidden", scrolled ? "text-ink" : "text-white")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-sand bg-paper px-5 py-4 lg:hidden">
            <div className="flex flex-col gap-3">
              {site.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="py-2 text-ink-muted"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Link
                href={site.sisterPath}
                className="py-2 font-semibold text-maroon"
                onClick={() => setOpen(false)}
              >
                {site.sisterLabelEn}
              </Link>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-maroon/20 px-4 py-3 text-center font-semibold text-maroon"
                onClick={() => setOpen(false)}
              >
                <InstagramIcon className="size-4" />
                Instagram
              </a>
              <a
                href={whatsappLink(owner.phone, undefined, owner.countryCode)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-maroon px-4 py-3 text-center font-semibold text-paper"
                onClick={() => setOpen(false)}
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
