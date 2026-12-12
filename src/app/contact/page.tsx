import { ContactContent } from "@/components/contact/contact-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact ESSCOM | Islamabad & Lahore Offices",
  "Call, WhatsApp or email ESSCOM about queue management systems. Main office in G-14 Islamabad, second office in Wapda Town Lahore. Open Mon–Sat.",
  "/contact/",
);
export default function ContactPage() { return <ContactContent />; }
