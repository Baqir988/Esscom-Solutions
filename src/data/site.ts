import type { NavigationItem, SiteConfig } from "@/types/site";
export const siteConfig: SiteConfig = {
  name: "ESSCOM",
  description:
    "ESSCOM supplies queue management systems and business technology in Pakistan, with its main office in Islamabad and a second office in Lahore.",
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
  // Office hours supplied by the company representative (Dec 2026). Sunday: closed.
  openingHours: [
    { label: "Monday – Friday", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "16:00", display: "9:00 am – 4:00 pm" },
    { label: "Saturday", days: ["Saturday"], opens: "10:00", closes: "15:00", display: "10:00 am – 3:00 pm" },
  ],
  socialLinks: [{ label: "Facebook", url: "https://www.facebook.com/ESSComEngineering" }],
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
export const stagingPages: { slug: string; title: string; description: string }[] = [];
