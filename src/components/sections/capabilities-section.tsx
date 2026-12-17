import Link from "next/link";
import { ArrowUpRight, Camera, DoorClosed, Fingerprint, ListOrdered, Monitor, ScanBarcode } from "lucide-react";
import { capabilities } from "@/data/company";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";

const icons = { queue: ListOrdered, fingerprint: Fingerprint, camera: Camera, pos: ScanBarcode, display: Monitor, gate: DoorClosed };

export function CapabilitiesSection({ className, title = "Systems for busy, shared and secure places", id }: { className?: string; title?: string; id?: string }) {
  return (
    <SectionWrapper className={className} id={id} aria-labelledby="capabilities-heading">
      <div className="section-top">
        <SectionHeading id="capabilities-heading" eyebrow="WHAT WE DO" title={title} />
        <Link className="text-link" href="/products/">See all products <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
      <div className="capability-grid">
        {capabilities.map((item) => {
          const Icon = icons[item.icon];
          return (
            <Link className={`capability-card capability-${item.icon}`} href={item.href} key={item.title}>
              <span className="capability-icon"><Icon size={28} strokeWidth={1.6} aria-hidden="true" /></span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ArrowUpRight className="capability-arrow" size={18} aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
