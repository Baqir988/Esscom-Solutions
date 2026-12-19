export type NavigationItem = { label: string; href: string };
export type SiteOffice = {
  name: string;
  city?: string;
  address: string;
  mapsUrl?: string | null;
};
export type SiteContact = {
  email: string | null;
  phone: string | null;
  /** Optional local-format text for display; phone keeps the international dialable value. */
  phoneDisplay?: string | null;
  whatsapp: string | null;
  address: string | null;
  mapsUrl: string | null;
  offices?: SiteOffice[];
};
/** One row of published opening hours; times are 24-hour HH:MM, Pakistan time. */
export type OpeningHours = {
  label: string;
  days: ("Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday")[];
  opens: string;
  closes: string;
  display: string;
};
export type SiteConfig = {
  name: string;
  description: string;
  contact: SiteContact;
  openingHours: OpeningHours[];
  socialLinks: { label: string; url: string }[];
  /** Official profiles given to search engines only (structured data `sameAs`); not shown on the page. */
  searchProfiles: string[];
};
