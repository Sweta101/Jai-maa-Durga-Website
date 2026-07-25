"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { business, navLinks } from "@/lib/content";
import { cn, whatsappLink } from "@/lib/utils";
import { InstagramIcon } from "@/components/InstagramIcon";
import { TrustMarquee } from "@/components/TrustMarquee";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const owner = business.owner;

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
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt={business.nameEn}
            width={48}
            height={48}
            className="size-11 rounded-full object-cover ring-2 ring-gold/70"
            priority
          />
          <div className="leading-tight">
            <p
              className={cn(
                "font-deva text-base font-semibold tracking-wide md:text-lg",
                scrolled ? "text-maroon" : "text-gold-soft",
              )}
            >
              {business.shortNameHi}
            </p>
            <p
              className={cn(
                "hidden text-[11px] tracking-[0.06em] sm:block",
                scrolled ? "text-ink-muted" : "text-white/70",
              )}
            >
              {business.nameEn}
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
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
          <a
            href={business.instagram.url}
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
              `Namaste, I want wholesale rates from ${business.nameEn}.`,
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
          className={cn("md:hidden", scrolled ? "text-ink" : "text-white")}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-sand bg-paper px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 text-ink-muted"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={business.instagram.url}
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
