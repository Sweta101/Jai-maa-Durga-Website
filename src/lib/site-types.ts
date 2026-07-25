export type SiteContact = {
  roleHi: string;
  roleEn: string;
  nameHi: string;
  nameEn: string;
  phone: string;
  countryCode: string;
  countryLabel: string;
  isOwner: boolean;
  image: string;
};

export type SiteLocation = {
  id: string;
  labelHi: string;
  labelEn: string;
  addressHi: string;
  addressEn: string;
  detailHi: string;
  detailEn: string;
  mapQuery: string;
  mapsUrl: string;
};

export type SiteContent = {
  id: "india" | "nepal";
  path: string;
  sisterPath: string;
  sisterLabelHi: string;
  sisterLabelEn: string;
  nameHi: string;
  shortNameHi: string;
  blessingHi: string;
  nameEn: string;
  relatedFirmLabelHi?: string;
  relatedFirmLabelEn?: string;
  houseHi: string;
  houseEn: string;
  fullNameHi: string;
  taglineHi: string;
  taglineEn: string;
  shopNo: string;
  mapsUrl: string;
  marquee: string;
  aboutCardImage?: string;
  logoImage: string;
  heroImage: string;
  instagram: {
    handle: string;
    url: string;
  };
  locations: SiteLocation[];
  owner: {
    roleHi: string;
    roleEn: string;
    nameHi: string;
    nameEn: string;
    phone: string;
    countryCode: string;
    countryLabel: string;
    image: string;
  };
  contacts: SiteContact[];
  products: {
    id: string;
    titleHi: string;
    titleEn: string;
    blurb: string;
    image: string;
    accent: string;
  }[];
  gallery: {
    src: string;
    alt: string;
  }[];
  navLinks: {
    href: string;
    label: string;
  }[];
};
