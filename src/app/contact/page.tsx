import { ContactContent } from "@/components/contact/contact-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact ESSCOM in Islamabad & Lahore | Queue Management Systems",
  "Contact ESSCOM by phone, WhatsApp or email about queue management systems and business technology. Find our offices in Islamabad and Lahore, Pakistan.",
  "/contact/",
);
export default function ContactPage() { return <ContactContent />; }
