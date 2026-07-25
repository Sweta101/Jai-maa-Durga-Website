"use client";

export function TrustMarquee() {
  const line =
    "1970 से गुणवत्ता, ईमानदारी और विश्वास की परंपरा - चार पीढ़ियों से आपके भरोसे का नाम।";
  // Duplicate once for a seamless loop (translate -50%)
  const strip = Array.from({ length: 6 }, () => line);

  return (
    <div className="overflow-hidden border-b border-gold/30 bg-maroon-deep text-gold-soft">
      <div className="flex w-max animate-marquee items-center whitespace-nowrap py-2 font-deva text-sm font-semibold tracking-wide md:text-[15px]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center">
            {strip.map((text, i) => (
              <span key={`${copy}-${i}`} className="inline-flex items-center px-5">
                <span>{text}</span>
                <span className="ml-5 text-gold/45" aria-hidden>
                  ◆
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
