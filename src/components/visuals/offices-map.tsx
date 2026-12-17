import { MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import type { SiteOffice } from "@/types/site";
import { directionsHref } from "@/lib/contact";

/** Position on the drawing. Islamabad is north-west of Lahore. */
const positions: Record<string, { left: string; top: string }> = {
  Islamabad: { left: "33%", top: "32%" },
  Lahore: { left: "66%", top: "72%" },
};

/** A simple drawing of the two office cities. It is deliberately not a national map and shows no borders. */
export function OfficesMap({ offices: records = siteConfig.contact.offices ?? [] }: { offices?: SiteOffice[] }) {
  const offices = records.flatMap((office) => {
    const position = office.city ? positions[office.city] : undefined;
    return position ? [{ ...office, position }] : [];
  });
  if (!offices.length) return null;
  return (
    <figure className="offices-map visual-panel">
      <div className="offices-canvas">
        <svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 60Q120 30 210 62T400 40M0 120q130-40 220 0t180-18M0 190q120-35 210 5t190-10M0 250q130-35 220 5t180-15" className="map-contour" vectorEffect="non-scaling-stroke" />
          <path d="M132 96C170 150 190 160 264 216" className="map-route" vectorEffect="non-scaling-stroke" />
        </svg>
        {offices.map((office) => {
          const href = directionsHref(office.mapsUrl ?? undefined);
          const pin = <><span className="pin"><MapPin size={22} aria-hidden="true" /></span><span className="pin-label">{office.city}</span></>;
          return href
            ? <a key={office.name} className="map-pin" style={office.position} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${office.city}: open the ${office.name} in Google Maps (opens in a new tab)`}>{pin}</a>
            : <span key={office.name} className="map-pin" style={office.position}>{pin}</span>;
        })}
      </div>
      <figcaption>Select a pin for directions in Google Maps. We take enquiries from across Pakistan. Drawing not to scale.</figcaption>
    </figure>
  );
}
