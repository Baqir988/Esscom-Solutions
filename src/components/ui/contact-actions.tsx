import { Mail, MessageCircle, Phone } from "lucide-react";
import { contactActions, type Inquiry } from "@/lib/contact";
import type { SiteContact } from "@/types/site";

const icons = { email: Mail, whatsapp: MessageCircle, phone: Phone };
export function ContactActions({ inquiry, contact, secondary = false }: { inquiry?: Inquiry; contact?: SiteContact; secondary?: boolean }) {
  return contactActions(inquiry, contact).map((action) => {
    const Icon = icons[action.id];
    return (
      <a className={`button ${secondary ? "button-secondary" : "button-primary"}`} href={action.href} key={action.id}>
        <Icon size={18} aria-hidden="true" />{action.label}
      </a>
    );
  });
}
