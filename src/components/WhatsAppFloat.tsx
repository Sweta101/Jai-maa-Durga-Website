"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/utils";
import { useSite } from "@/components/SiteProvider";

export function WhatsAppFloat() {
  const site = useSite();
  const owner = site.owner;

  return (
    <motion.a
      href={whatsappLink(
        owner.phone,
        `Namaste, I want wholesale rates from ${site.nameEn}.`,
        owner.countryCode,
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-leaf px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(61,107,79,0.45)]"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
    >
      <MessageCircle className="size-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
