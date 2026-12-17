import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";

const parts = [
  { title: "Queue ticket kiosk", description: "Visitors take a numbered ticket when they arrive.", href: "/products/queue-ticket-kiosk/" },
  { title: "Queue counter display", description: "Large numbers show who is next and which counter to visit.", href: "/products/queue-counter-display/" },
  { title: "Operator keypad", description: "Staff call the next number with one key press.", href: "/products/queue-operator-keypad/" },
];

/** Homepage introduction to the main product, linking to its guide and its parts. */
export function QueueFocusSection({ className }: { className?: string }) {
  return (
    <SectionWrapper className={className} id="queue-management">
      <div className="split-layout">
        <div className="editorial-copy">
          <SectionHeading eyebrow="OUR MAIN PRODUCT" title="A queue management system for busy counters" />
          <p>A queue management system, also called a token system, gives each visitor a number and calls them to the right counter in order. People can sit down while they wait, and staff serve one person at a time.</p>
          <p>The ESS-Queue Management System from ESSCOM suits banks, hospitals, government offices and customer service centres in Islamabad, Lahore and across Pakistan.</p>
          <Link className="text-link" href="/solutions/queue-management/">Queue management system guide <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="benefit-list">
          {parts.map((part) => (
            <article key={part.href}>
              <Check size={19} aria-hidden="true" />
              <div>
                <h3><Link href={part.href}>{part.title}</Link></h3>
                <p>{part.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
