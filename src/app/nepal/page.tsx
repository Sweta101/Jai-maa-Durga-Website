import type { Metadata } from "next";
import { nepalSite } from "@/lib/nepal-site";
import { SiteHome } from "@/components/SiteHome";

export const metadata: Metadata = {
  title: "श्री शिव पार्वती ट्रेडर्स | Shree Shiv Parvati Traders — Nepal",
  description:
    "श्री शिव पार्वती ट्रेडर्स, मलंगवा न. पा. ९, सर्लाही (नेपाल). Owner Himanshu Raj Narayan. Wholesale potatoes & onions.",
  openGraph: {
    title: "Shree Shiv Parvati Traders",
    description:
      "Nepal branch — wholesale potatoes & onions in Malangwa, Sarlahi. Owner Himanshu Raj Narayan.",
    images: ["/images/nepal-business-card.png"],
  },
};

export default function NepalPage() {
  return <SiteHome site={nepalSite} />;
}
