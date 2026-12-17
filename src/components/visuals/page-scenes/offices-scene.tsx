import { MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import type { SiteOffice } from "@/types/site";
import { directionsHref } from "@/lib/contact";
import { Scene } from "../scene";
import { at, glow } from "../scene-parts";

const width = 560, height = 400;
/** Longitude and latitude to a position on the drawing. */
const project = (longitude: number, latitude: number) => [62 + (longitude - 60.8) * 24.7, 8 + (37.1 - latitude) * 28.6] as const;

const cities: Record<string, { longitude: number; latitude: number; label: "left" | "right" }> = {
  Islamabad: { longitude: 73.05, latitude: 33.68, label: "left" },
  Lahore: { longitude: 74.36, latitude: 31.52, label: "right" },
};

/** A simplified outline, hand placed. It fades out in the north-east and is not a border reference. */
const outline: [number, number][] = [
  [61.6, 25.1], [62.4, 25.2], [63.5, 25.2], [64.7, 25.2], [66.4, 25.4], [66.7, 24.9], [67.3, 24.1], [68.2, 23.7], [68.8, 24.3], [71, 24.4], [70.7, 25.7], [70.1, 26.6], [69.5, 26.9], [70.4, 27.9],
  [71.9, 27.9], [72.9, 29], [73.4, 29.9], [74.5, 31], [74.5, 31.7], [75.3, 32.3], [75.8, 33.2], [76.6, 34], [77.8, 35.5], [76, 36.6], [74.6, 37], [72.3, 36.7], [71.3, 36.1], [71.6, 35.3], [71.1, 34.4],
  [70, 33.9], [70.3, 33.3], [69.5, 33], [69.2, 31.9], [68, 31.6], [66.9, 31.3], [66.4, 30.9], [66.3, 29.9], [64.1, 29.4], [62.5, 29.4], [60.9, 29.8], [61.7, 28.6], [62.8, 28.2], [62.8, 27.3], [63.3, 27.1], [63.2, 26.6], [61.9, 26.2],
];
const shape = `M${outline.map(([longitude, latitude]) => project(longitude, latitude).map(Math.round).join(" ")).join("L")}Z`;

/** Contact: a map with a pulsing pin for each office. The pins open Google Maps. */
export function OfficesScene({ offices: records = siteConfig.contact.offices ?? [] }: { offices?: SiteOffice[] }) {
  const offices = records.flatMap((office) => {
    const city = office.city ? cities[office.city] : undefined;
    return city ? [{ ...office, label: city.label, position: project(city.longitude, city.latitude) }] : [];
  });
  if (!offices.length) return null;
  const route = `M${offices.map((office) => office.position.map(Math.round).join(" ")).join("L")}`;
  const [fadeX, fadeY] = project(76.4, 35.4);
  return (
    <Scene className="offices-scene">
      <svg viewBox={`0 0 ${width} ${height}`} fill="none" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="map-dots" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="5.5" cy="5.5" r="2.2" fill="#4c7391" /></pattern>
          <radialGradient id="map-fade" gradientUnits="userSpaceOnUse" cx={fadeX} cy={fadeY} r="112"><stop offset=".55" stopColor="#000" /><stop offset="1" stopColor="#fff" /></radialGradient>
          <mask id="map-mask" maskUnits="userSpaceOnUse" x="0" y="-20" width={width} height={height + 40}><rect y="-20" width={width} height={height + 40} fill="url(#map-fade)" /></mask>
        </defs>
        <g mask="url(#map-mask)">
          <path d={shape} fill="url(#map-dots)" />
          <path d={shape} stroke="#7d9cb8" strokeWidth="2" strokeLinejoin="round" />
        </g>
        {offices.length > 1 && <path d={route} stroke={glow} strokeWidth="2" strokeDasharray="3 6" strokeLinecap="round" />}
      </svg>
      {offices.map((office, index) => {
        const href = directionsHref(office.mapsUrl ?? undefined);
        const style = { left: `${(office.position[0] / width) * 100}%`, top: `${(office.position[1] / height) * 100}%` };
        const pin = <><span className="scene-pin"><i className="s-ping" style={at(index / 2)} /><MapPin size={18} aria-hidden="true" /></span><span className="scene-pin-label">{office.city}</span></>;
        const shared = { className: "scene-place", style, "data-label": office.label };
        return href
          ? <a {...shared} key={office.name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${office.city}: open the ${office.name} in Google Maps (opens in a new tab)`}>{pin}</a>
          : <span {...shared} key={office.name}>{pin}</span>;
      })}
    </Scene>
  );
}
