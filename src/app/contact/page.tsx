import { ContactContent } from "@/components/contact/contact-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact ESSCOM | Islamabad & Lahore Offices",
  "Call, WhatsApp or send an enquiry to ESSCOM for a quotation. Main office in G-14 Islamabad, second office in Wapda Town Lahore. Open Monday to Saturday.",
  "/contact/",
);
export default function ContactPage() { return <ContactContent />; }
