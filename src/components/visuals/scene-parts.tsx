import type { CSSProperties } from "react";
import { QueueTicker } from "./queue-ticker";

/** Start point of a part's movement, as a share of the scene's cycle (0 to 1). */
export const at = (start: number, extra: Record<string, string | number> = {}) => ({ "--at": start, ...extra }) as CSSProperties;

export const lines = "#3b6484";
export const panel = "#0f2c4b";
export const light = "#e7eff7";
export const glow = "#67e8f9";
export const blue = "#1458d4";

/** A connecting line. */
export function Wire({ d }: { d: string }) {
  return <path d={d} stroke={lines} strokeWidth="2" />;
}
/** A dot of light that travels along a path once per cycle. */
export function Pulse({ d, start }: { d: string; start: number }) {
  return (
    <g className="s-pulse" style={at(start)} stroke={glow} strokeLinecap="round">
      <path d={d} pathLength="100" strokeWidth="14" opacity=".25" />
      <path d={d} pathLength="100" strokeWidth="6" />
    </g>
  );
}
export function Panel({ x, y, width, height, radius = 14 }: { x: number; y: number; width: number; height: number; radius?: number }) {
  return <rect x={x} y={y} width={width} height={height} rx={radius} fill={panel} stroke="#5b7f9c" strokeWidth="2" />;
}
/** Outline that lights up for a moment, to show that something arrived. */
export function Flash({ x, y, width, height, radius = 14, start }: { x: number; y: number; width: number; height: number; radius?: number; start: number }) {
  return <rect className="s-flash" style={at(start)} x={x} y={y} width={width} height={height} rx={radius} stroke={glow} strokeWidth="3" />;
}
export function Label({ x, y, children, size = 14 }: { x: number; y: number; children: string; size?: number }) {
  return <text x={x} y={y} textAnchor="middle" fill="#b5c9da" fontSize={size} fontWeight="600">{children}</text>;
}

/** Queue display, 280 × 142, drawn from its top left corner. */
export function QueueDisplay({ id }: { id: string }) {
  return (
    <>
      <Panel x={0} y={0} width={280} height={142} />
      <text x="26" y="36" fill="#b5c9da" fontSize="15" fontWeight="600">Now serving</text>
      <text x="172" y="36" fill="#b5c9da" fontSize="15" fontWeight="600">Counter</text>
      <g transform="translate(26 100)"><QueueTicker id={id} /></g>
      <path d="M26 122h228" stroke={lines} strokeWidth="2" />
    </>
  );
}

/** Ticket kiosk, 108 × 92. The ticket slides out of the slot. */
export function Kiosk({ id }: { id: string }) {
  return (
    <>
      <clipPath id={`${id}-slot`}><rect x="20" y="57" width="70" height="50" /></clipPath>
      <path d="M12 0h84l12 92H0Z" fill={light} />
      <rect x="22" y="10" width="64" height="30" rx="5" fill={blue} />
      <path d="M32 21h44m-44 9h28" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 56h64" stroke="#0b1f3a" strokeWidth="5" strokeLinecap="round" />
      <g clipPath={`url(#${id}-slot)`}>
        <g className="s-ticket">
          <path d="M34 58h40v30l-5-4-5 4-5-4-5 4-5-4-5 4-5-4-5 4Z" fill="#fff" stroke="#9db4c9" />
          <path d="M43 66h22m-22 8h14" stroke={blue} strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>
    </>
  );
}

const ridges = "M-15 16V5c0-21 30-21 30 0v13M-8 21V6c0-11 16-11 16 0v17M0 23V6";
/** Fingerprint drawn around its centre, about 30 × 34. */
export function Fingerprint({ color = blue }: { color?: string }) {
  return (
    <g strokeLinecap="round" strokeWidth="2.6">
      <path d={ridges} stroke={color} />
      <path className="s-print-glow" d={ridges} stroke="#06b6d4" strokeWidth="3.4" />
      <path className="s-scan" d="M-22-12h44" stroke="#06b6d4" strokeWidth="3" />
    </g>
  );
}
/** Fingerprint terminal, 96 × 94. */
export function Terminal() {
  return (
    <>
      <rect width="96" height="94" rx="12" fill={light} />
      <rect x="10" y="10" width="76" height="28" rx="5" fill="#0b1f3a" />
      <path className="s-check" d="m38 24 7 7 14-14" stroke={glow} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(48 64)"><Fingerprint /></g>
    </>
  );
}
/** Ceiling camera that turns around its mount at 0,0. */
export function DomeCamera({ id }: { id: string }) {
  return (
    <>
      <linearGradient id={`${id}-view`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={glow} stopOpacity=".5" /><stop offset="1" stopColor={glow} stopOpacity="0" /></linearGradient>
      <path d="M0-24V0" stroke="#8fb0c9" strokeWidth="6" />
      <g className="s-pan">
        <path d="M-6 28-150 340H10Z" fill={`url(#${id}-view)`} />
        <path d="M-36 0h72v14a36 36 0 0 1-72 0Z" fill={light} />
        <path d="M-36 0h72v8h-72z" fill="#b9cde0" />
        <circle cx="-2" cy="28" r="13" fill="#0b1f3a" stroke={light} /><circle cx="-2" cy="28" r="6" fill={glow} />
        <circle className="s-blink" cx="25" cy="17" r="3.5" fill="#ef4444" />
      </g>
    </>
  );
}
