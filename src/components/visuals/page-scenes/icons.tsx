import { glow, light } from "../scene-parts";

/** Simple line drawings, each centred on 0,0 and about 60 wide. */
export const deviceIcons = {
  display: <><rect x="-30" y="-20" width="60" height="38" rx="5" stroke={light} /><path d="M-18-4h14M6-4h12M-18 7h36" stroke={glow} /></>,
  camera: <><path d="M-28-16h40l14 10v10l-14 8h-40Z" stroke={light} /><circle cx="14" cy="-1" r="6" stroke={glow} /><path d="M-12 12v10h-14" stroke={light} /></>,
  fingerprint: <><path d="M-18 18V2c0-25 36-25 36 0v15M-10 22V3c0-13 20-13 20 0v19" stroke={light} /><path d="M0 24V3" stroke={glow} /></>,
  solar: <><path d="M-22-18h44l8 34h-60Z" stroke={light} /><path d="M-26-1h52M-7-18l-3 34M7-18l3 34" stroke={glow} /><path d="M0 16v8" stroke={light} /></>,
  scanner: <><path d="M-24-18h34l10 8-10 10h-34ZM-16 0l-6 22h14L-2 0" stroke={light} /><path d="M26-18v18M32-14v10" stroke={glow} /></>,
  gate: <><path d="M-26-20h14v42h-14Z" stroke={light} /><path d="M-12-8h42v8h-42" stroke={light} /><path d="m-2-8-5 8M10-8 5 0M22-8l-5 8" stroke={glow} /></>,
  printer: <><path d="M-26-6h52v22h-52ZM-16-6v-14h32v14" stroke={light} /><path d="M-12 8h24M-12 16v8h24v-8" stroke={glow} /></>,
  lock: <><rect x="-20" y="-4" width="40" height="28" rx="5" stroke={light} /><path d="M-12-4v-8c0-16 24-16 24 0v8" stroke={light} /><path d="M0 6v8" stroke={glow} /></>,
} as const;
export type DeviceIcon = keyof typeof deviceIcons;
export function Device({ name }: { name: DeviceIcon }) {
  return <g strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{deviceIcons[name]}</g>;
}
