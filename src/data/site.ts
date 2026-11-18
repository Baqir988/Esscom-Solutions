import type { NavigationItem, SiteConfig } from "@/types/site";
export const siteConfig: SiteConfig = {
  name: "ESSCOM",
  description:
    "ESSCOM company profile and equipment references, with division attribution and current availability identified separately.",
  // Official ESSCOM contact details supplied by the company representative.
  // Keep dialable numbers international; phoneDisplay preserves the supplied local format.
  contact: {
    email: "Technoworld.int@gmail.com",
    phone: "+923218505044",
    phoneDisplay: "03218505044",
    whatsapp: "+923218505044",
    address: null,
    mapsUrl: null,
    offices: [
      {
        name: "Islamabad Office",
        address: "Plot no.2 & 3, Main Road # 2, Near Sirinagar Highway, G-14 Islamabad.",
      },
      {
        name: "Lahore Office",
        address: "269k-1, Wapda Town Lahore.",
      },
    ],
  },
  socialLinks: [],
};
export const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Solutions", href: "/solutions/" },
  { label: "Products", href: "/products/" },
  { label: "Projects", href: "/projects/" },
  { label: "Clients & Partners", href: "/clients-partners/" },
  { label: "Contact Us", href: "/contact/" },
];
export const stagingPages = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    description:
      "The privacy policy is awaiting review. This preview has no contact form, analytics, or account registration.",
  },
] as const;
