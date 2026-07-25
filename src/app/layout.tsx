import type { Metadata } from "next";
import { Fraunces, Manrope, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const devanagari = Noto_Serif_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "जय माँ दुर्गा आलू भण्डार | Jai Maa Durga Aaloo Bhandaar",
  description:
    "जय माँ दुर्गा आलू भण्डार संबंधित फर्म श्री दीनानारायण एंड ग्रैंडसन्स. Owner Vijay Kumar Shah. Wholesale potatoes & onions — Shop No. 03, Sitamarhi Mandi & Sonbarsa, Bihar.",
  openGraph: {
    title: "Jai Maa Durga Aaloo Bhandaar",
    description:
      "Related firm Shri Dinanarayan & Grandsons. Owner Vijay Kumar Shah — wholesale potatoes & onions in Sitamarhi.",
    images: ["/images/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      className={`${display.variable} ${body.variable} ${devanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        {children}
      </body>
    </html>
  );
}
