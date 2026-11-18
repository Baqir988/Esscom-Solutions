export type NavigationItem = { label: string; href: string };
export type SiteOffice = {
  name: string;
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
export type SiteConfig = {
  name: string;
  description: string;
  contact: SiteContact;
  socialLinks: { label: string; url: string }[];
};
