import Image from "next/image";
import { business, navLinks } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-sand bg-paper py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt=""
            width={44}
            height={44}
            className="rounded-full ring-2 ring-gold/50"
          />
          <div>
            <p className="font-deva font-semibold text-maroon">
              {business.nameHi}
            </p>
            <p className="font-deva text-xs text-ink-muted">
              {business.relatedFirmLabelHi}: {business.houseHi}
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-5 text-sm text-ink-muted">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-maroon">
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-ink-muted">
          © {new Date().getFullYear()} {business.nameEn} · Owner{" "}
          {business.owner.nameEn}
        </p>
      </div>
    </footer>
  );
}
