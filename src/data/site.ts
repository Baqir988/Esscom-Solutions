import type { SiteConfig } from "@/types/site";

/**
 * The ESSCOM email address, supplied December 2026. It can later change to one like "info@esscom.com.pk".
 * Set it to null to hide every email link, card and structured-data field.
 */
export const EMAIL: string | null = "solutionsesscom@gmail.com";

/** Builds a Google Maps search link from an office address. */
const mapsSearch = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

/** Single source of truth for the business name, contact details, offices and hours. */
export const siteConfig: SiteConfig = {
  name: "ESSCOM",
  description:
    "ESSCOM supplies queue management systems in Pakistan, along with biometric attendance and CCTV. Our main office is in Islamabad and our second office is in Lahore.",
  contact: {
    email: EMAIL,
    // Keep dialable numbers international; phoneDisplay keeps the familiar local format.
    phone: "+923218505044",
    phoneDisplay: "0321 8505044",
    whatsapp: "+923218505044",
    address: null,
    mapsUrl: null,
    offices: [
      {
        name: "Islamabad Office",
        city: "Islamabad",
        address: "Plot no. 2 & 3, Main Road # 2, Near Srinagar Highway, G-14 Islamabad.",
        mapsUrl: mapsSearch("Main Road 2, near Srinagar Highway, G-14, Islamabad, Pakistan"),
      },
      {
        name: "Lahore Office",
        city: "Lahore",
        address: "269k-1, Wapda Town Lahore.",
        mapsUrl: mapsSearch("269 K-1, Wapda Town, Lahore, Pakistan"),
      },
    ],
  },
  // Office hours supplied by the company representative (Dec 2026). Sunday: closed.
  openingHours: [
    { label: "Monday – Friday", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "16:00", display: "9:00 am – 4:00 pm" },
    { label: "Saturday", days: ["Saturday"], opens: "10:00", closes: "15:00", display: "10:00 am – 3:00 pm" },
  ],
  socialLinks: [{ label: "Facebook", url: "https://www.facebook.com/ESSComEngineering" }],
  // New ESSCOM Facebook page (Dec 2026). Owner asked for it in search data only, not as a visible link.
  searchProfiles: ["https://www.facebook.com/profile.php?id=61597737660868"],
};
