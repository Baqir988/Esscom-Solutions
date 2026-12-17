import { MessageCircle, Phone } from "lucide-react";
import { contactActions } from "@/lib/contact";

/** Floating call and WhatsApp buttons for small screens. */
export function QuickContact() {
  const actions = contactActions().filter((action) => action.id !== "email");
  if (!actions.length) return null;
  return (
    <div className="quick-contact" role="group" aria-label="Quick contact">
      {actions.map((action) => {
        const Icon = action.id === "phone" ? Phone : MessageCircle;
        return <a key={action.id} href={action.href} aria-label={action.label} className={`quick-contact-${action.id}`}><Icon size={22} aria-hidden="true" /></a>;
      })}
    </div>
  );
}
