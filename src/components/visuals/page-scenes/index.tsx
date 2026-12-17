import type { ReactNode } from "react";
import { publicProcessSteps } from "@/data/company";
import { Scene } from "../scene";
import { at, blue, Fingerprint, Flash, glow, Kiosk, Label, light, Panel, panel, Pulse, QueueDisplay, Wire } from "../scene-parts";
import { Device, type DeviceIcon } from "./icons";

/** Canvas shared by every page illustration. They are decorative, so screen readers skip them. */
function Canvas({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Scene className={className}>
      <svg viewBox="0 0 560 400" fill="none" aria-hidden="true" focusable="false">{children}</svg>
    </Scene>
  );
}

/** Solutions: four systems around one centre, exchanging signals. */
export function SolutionsScene() {
  const spokes: { icon: DeviceIcon; label: string; x: number; y: number; path: string }[] = [
    { icon: "display", label: "Queue", x: 40, y: 36, path: "M170 92h110v74" },
    { icon: "camera", label: "CCTV", x: 390, y: 36, path: "M390 92H280v74" },
    { icon: "solar", label: "Solar", x: 390, y: 252, path: "M390 308H280v-74" },
    { icon: "fingerprint", label: "Attendance", x: 40, y: 252, path: "M170 308h110v-74" },
  ];
  return (
    <Canvas>
      {spokes.map((spoke) => <Wire key={spoke.icon} d={spoke.path} />)}
      {spokes.map((spoke, index) => <Pulse key={spoke.icon} d={spoke.path} start={index / 4} />)}
      <circle className="s-breathe" cx="280" cy="200" r="52" fill={glow} opacity=".16" />
      <circle cx="280" cy="200" r="36" fill={blue} stroke={glow} strokeWidth="2" />
      <path d="M266 190h28M266 200h28M266 210h16" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      {spokes.map((spoke, index) => (
        <g key={spoke.icon} transform={`translate(${spoke.x} ${spoke.y})`}>
          <Panel x={0} y={0} width={130} height={112} />
          <Flash x={0} y={0} width={130} height={112} start={index / 4} />
          <g transform="translate(65 46)"><Device name={spoke.icon} /></g>
          <Label x={65} y={96}>{spoke.label}</Label>
        </g>
      ))}
    </Canvas>
  );
}

/** Queue management: tickets travel from the kiosk to each counter in turn. */
export function QueueScene() {
  // The display starts at counter 2, so the first ticket goes to counter 3.
  const counters = [3, 4, 1, 2];
  const left = (counter: number) => 182 + (counter - 1) * 96;
  return (
    <Canvas className="queue-scene">
      <g transform="translate(200 16) scale(.96)"><QueueDisplay id="queue" /></g>
      <Wire d="M122 222h392" />
      {[1, 2, 3, 4].map((counter) => <Wire key={counter} d={`M${left(counter) + 41} 222v58`} />)}
      <g transform="translate(18 176)"><Kiosk id="queue" /></g>
      {counters.map((counter, index) => (
        <g key={counter}>
          <g transform={`translate(${left(counter)} 280)`}>
            <Panel x={0} y={0} width={82} height={68} radius={12} />
            <Flash x={0} y={0} width={82} height={68} radius={12} start={index / 4 + 0.2} />
            <text x="41" y="44" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="700">{counter}</text>
          </g>
          <g className="s-token" style={at(index / 4, { "--dx": `${left(counter) + 41 - 122}px` })}>
            <rect x="106" y="211" width="32" height="22" rx="4" fill="#fff" />
            <path d="M113 219h18m-18 6h11" stroke={blue} strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      ))}
    </Canvas>
  );
}

/** What each monitor shows: a corridor, a door, a parked car and shop shelves. */
const liveViews = [
  "M4 80 26 56V32L4 10M66 80 44 56V32L60 16M26 32h18v24H26Z",
  "M6 74h58M22 74V26h26v48M41 50v5",
  "M6 70h58M12 64V54l8-4 7-13h18l7 13 8 4v10ZM27 50h18",
  "M8 28h54M8 50h54M8 72h54M15 28V17h10v11M34 50V38h9v12M47 50V42h9v8M18 72V60h14v12",
];
/** CCTV: a floor plan seen from above, linked to a recorder and a wall of live pictures. */
export function CctvScene() {
  const cameras = [
    { x: 30, y: 50, turn: 45, room: "hall" },
    { x: 322, y: 50, turn: 135, room: "office" },
    { x: 322, y: 350, turn: 205, room: "yard" },
  ];
  const toRecorder = "M332 300h72";
  const toScreens = "M464 270v-34";
  return (
    <Canvas>
      <defs>
        <clipPath id="plan-hall"><path d="M22 42h176v158H22z" /></clipPath>
        <clipPath id="plan-office"><path d="M198 42h132v158H198z" /></clipPath>
        <clipPath id="plan-yard"><path d="M22 200h308v158H22z" /></clipPath>
        <radialGradient id="plan-cone" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="200"><stop stopColor={glow} stopOpacity=".6" /><stop offset="1" stopColor={glow} stopOpacity="0" /></radialGradient>
      </defs>
      <rect x="22" y="42" width="308" height="316" rx="6" fill={panel} />
      {cameras.map((camera, index) => (
        <g key={camera.room} clipPath={`url(#plan-${camera.room})`}>
          <g transform={`translate(${camera.x} ${camera.y}) rotate(${camera.turn})`}>
            <path className="s-sweep" style={at(-index * 0.28)} d="M0 0 190-88A210 210 0 0 1 190 88Z" fill="url(#plan-cone)" />
          </g>
        </g>
      ))}
      <path d="M22 42h308v316H22ZM198 42v60m0 44v54M22 200h92m48 0h168" stroke="#7d9cb8" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      {cameras.map((camera) => <circle key={camera.room} cx={camera.x} cy={camera.y} r="9" fill={glow} stroke="#0b1f3a" strokeWidth="3" />)}
      <Wire d={toRecorder} /><Wire d={toScreens} />
      {[0, 0.33, 0.66].map((start) => <Pulse key={start} d={toRecorder} start={start} />)}
      {[0.16, 0.49, 0.82].map((start) => <Pulse key={start} d={toScreens} start={start} />)}
      <Panel x={380} y={42} width={168} height={194} />
      {[0, 1, 2, 3].map((index) => {
        const x = 392 + (index % 2) * 74;
        const y = 54 + Math.floor(index / 2) * 87;
        return (
          <g key={index}>
            <rect x={x} y={y} width="70" height="83" rx="5" fill="#0b1f3a" />
            <path d={liveViews[index]} transform={`translate(${x} ${y})`} stroke="#5b7f9c" strokeWidth="2.5" strokeLinejoin="round" />
            <circle className="s-blink" style={at(-index * 0.06)} cx={x + 60} cy={y + 10} r="4" fill="#f05252" />
          </g>
        );
      })}
      <Panel x={404} y={270} width={120} height={58} radius={10} />
      <path d="M420 290h50m-50 14h34" stroke={light} strokeWidth="3" strokeLinecap="round" />
      <circle className="s-blink" cx="492" cy="297" r="4.5" fill="#34d399" /><circle className="s-blink" style={at(-0.1)} cx="507" cy="297" r="4.5" fill={glow} />
      <Label x={464} y={350}>Recorder</Label>
    </Canvas>
  );
}

/** Attendance: a finger is scanned, a face is checked and the log fills in. */
export function AttendanceScene() {
  const first = "M158 170h44";
  const second = "M352 170h44";
  return (
    <Canvas>
      <Wire d={first} /><Wire d={second} />
      <Pulse d={first} start={0.02} /><Pulse d={second} start={0.3} />
      <g transform="translate(18 82)">
        <rect width="140" height="176" rx="18" fill={light} />
        <g transform="translate(70 80) scale(2.1)"><g className="scan-early"><Fingerprint /></g></g>
        <Flash x={0} y={0} width={140} height={176} radius={18} start={0.02} />
      </g>
      <g transform="translate(202 82)">
        <Panel x={0} y={0} width={150} height={176} radius={18} />
        <path d="M28 48V28h20M102 28h20v20M122 128v20h-20M48 148H28v-20" stroke={glow} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M75 44c-20 0-30 14-30 34 0 24 14 42 30 42s30-18 30-42c0-20-10-34-30-34Z" stroke={light} strokeWidth="3" />
        <path d="M62 78h4m18 0h4M66 98c6 5 12 5 18 0" stroke={light} strokeWidth="3.5" strokeLinecap="round" />
        <path className="s-face" d="M34 40h82" stroke={glow} strokeWidth="3" strokeLinecap="round" />
        <Flash x={0} y={0} width={150} height={176} radius={18} start={0.28} />
      </g>
      <g transform="translate(396 82)">
        <Panel x={0} y={0} width={148} height={176} radius={18} />
        {[0, 1, 2, 3].map((row) => (
          <g key={row} transform={`translate(16 ${20 + row * 37})`}>
            <rect width="116" height="28" rx="6" fill="#16385c" />
            <g className="s-row" style={at(row * 0.09)}>
              <circle cx="15" cy="14" r="7" fill={glow} /><path d="m11.5 14 2.5 2.5 4.5-5" stroke="#0b1f3a" strokeWidth="2" />
              <path d={`M32 14h${[46, 34, 52, 40][row]}`} stroke={light} strokeWidth="5" strokeLinecap="round" />
              <path d="M98 14h8" stroke="#7d9cb8" strokeWidth="5" strokeLinecap="round" />
            </g>
          </g>
        ))}
      </g>
      <Label x={88} y={288}>Scan</Label><Label x={277} y={288}>Verify</Label><Label x={470} y={288}>Log</Label>
    </Canvas>
  );
}

function Sun() {
  return (
    <>
      <circle className="s-breathe" r="46" fill="#fbbf24" opacity=".16" />
      <g className="s-spin" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round">
        {Array.from({ length: 8 }, (_, index) => <path key={index} d="M0-34v-10" transform={`rotate(${index * 45})`} />)}
      </g>
      <circle r="24" fill="#fbbf24" />
    </>
  );
}
/** Battery, 84 × 122, whose bars fill from the bottom. */
function Battery() {
  return (
    <>
      <path d="M28-10h28V0H28z" fill="#7d9cb8" />
      <Panel x={0} y={0} width={84} height={122} radius={12} />
      {[0, 1, 2, 3].map((bar) => <rect key={bar} className="s-charge" style={at(bar * 0.14)} x="12" y={92 - bar * 26} width="60" height="18" rx="4" fill="#34d399" />)}
    </>
  );
}
/** Solar: sunlight to panels, inverter, battery and house. */
export function SolarScene() {
  const toInverter = "M188 262h64";
  const toBattery = "M292 230v-52";
  const toHouse = "M332 262h70";
  return (
    <Canvas>
      <g transform="translate(70 72)"><Sun /></g>
      {[0, 1, 2].map((ray) => <path key={ray} className="s-ray" style={at(ray * 0.08)} d={`M${104 + ray * 18} ${116 - ray * 20} ${124 + ray * 22} ${160 - ray * 10}`} stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />)}
      <path d="M58 186h132l-24 104H24Z" fill={blue} stroke={light} strokeWidth="3" strokeLinejoin="round" />
      <path d="M102 186 72 290M146 186l-28 104M50 220h132M37 256h137" stroke="#9cc3f5" strokeWidth="2" />
      <path d="M96 290v36m-24 0h48" stroke="#7d9cb8" strokeWidth="5" strokeLinecap="round" />
      <Wire d={toInverter} /><Wire d={toBattery} /><Wire d={toHouse} />
      {[0, 0.33, 0.66].map((start) => <g key={start}><Pulse d={toInverter} start={start} /><Pulse d={toBattery} start={start + 0.14} /><Pulse d={toHouse} start={start + 0.16} /></g>)}
      <g transform="translate(252 230)">
        <Panel x={0} y={0} width={80} height={70} radius={12} />
        <path d="M16 34c8-20 16-20 24 0s16 20 24 0" stroke={glow} strokeWidth="3.5" strokeLinecap="round" />
        <circle className="s-blink" cx="66" cy="14" r="4" fill="#34d399" />
      </g>
      <g transform="translate(250 52)"><Battery /></g>
      <g transform="translate(402 168)">
        <path d="M0 62 66 8l66 54" stroke={light} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 54v104h104V54L66 12Z" fill={panel} stroke={light} strokeWidth="3" strokeLinejoin="round" />
        <rect className="s-window" x="30" y="74" width="30" height="30" rx="3" fill="#fde68a" /><rect x="76" y="90" width="28" height="68" rx="3" fill="#16385c" stroke="#7d9cb8" strokeWidth="2" />
      </g>
      <Label x={107} y={352}>Panels</Label><Label x={292} y={326}>Inverter</Label><Label x={292} y={34}>Battery</Label><Label x={468} y={352}>Home</Label>
    </Canvas>
  );
}

/** Products: line drawings of equipment that float gently. */
export function CatalogScene() {
  const devices: DeviceIcon[] = ["camera", "display", "scanner", "solar", "gate", "fingerprint"];
  return (
    <Canvas>
      {devices.map((name, index) => (
        <g key={name} transform={`translate(${46 + (index % 3) * 164} ${56 + Math.floor(index / 3) * 154})`}>
          <g className="s-bob" style={at(-((index * 5) % 6) / 6)}>
            <Panel x={0} y={0} width={140} height={126} radius={16} />
            <Flash x={0} y={0} width={140} height={126} radius={16} start={index / 6} />
            <g transform="translate(70 62) scale(1.35)"><Device name={name} /></g>
          </g>
        </g>
      ))}
    </Canvas>
  );
}

/** Solar calculator: a meter whose needle moves while sunlight charges a battery. */
export function CalculatorScene() {
  const toMeter = "M112 112h40v88h24";
  const toBattery = "M392 200h56";
  return (
    <Canvas>
      <Wire d={toMeter} /><Wire d={toBattery} />
      {[0, 0.33, 0.66].map((start) => <g key={start}><Pulse d={toMeter} start={start} /><Pulse d={toBattery} start={start + 0.18} /></g>)}
      <g transform="translate(66 112)"><Sun /></g>
      <g transform="translate(284 228)">
        <path d="M-118 46V0a118 118 0 0 1 236 0v46Z" fill={panel} stroke="#5b7f9c" strokeWidth="2" strokeLinejoin="round" />
        <path d="M-88 0A88 88 0 0 1-44-76" stroke="#34d399" strokeWidth="12" /><path d="M-40-78.4A88 88 0 0 1 40-78.4" stroke={glow} strokeWidth="12" /><path d="M44-76A88 88 0 0 1 88 0" stroke="#fbbf24" strokeWidth="12" />
        {[-75, -45, -15, 15, 45, 75].map((angle) => <path key={angle} d="M0-72v9" transform={`rotate(${angle})`} stroke="#7d9cb8" strokeWidth="2.5" />)}
        <g className="s-needle"><path d="M0 0v-62" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></g>
        <circle r="10" fill="#fff" />
        <text y="34" textAnchor="middle" fill="#b5c9da" fontSize="16" fontWeight="600">kWh per day</text>
      </g>
      <g transform="translate(448 140)"><Battery /></g>
    </Canvas>
  );
}

/** About: the confirmed steps of a project, lighting up one after another. */
export function ProcessScene() {
  const steps = publicProcessSteps;
  const gap = 400 / (steps.length - 1);
  const point = (index: number) => ({ x: 80 + index * gap, y: index % 2 ? 260 : 140 });
  const share = 1 / steps.length;
  return (
    <Canvas>
      {steps.slice(1).map((step, index) => {
        const from = point(index), to = point(index + 1), middle = (from.x + to.x) / 2;
        const path = `M${from.x} ${from.y}C${middle} ${from.y} ${middle} ${to.y} ${to.x} ${to.y}`;
        return <g key={step.title}><Wire d={path} /><Pulse d={path} start={index * share + 0.06} /></g>;
      })}
      {steps.map((step, index) => {
        const { x, y } = point(index);
        return (
          <g key={step.title} transform={`translate(${x} ${y})`}>
            <circle r="34" fill={panel} stroke="#5b7f9c" strokeWidth="2" />
            <g className="s-node" style={at(index * share)}><circle r="44" stroke={glow} strokeWidth="2" opacity=".5" /><circle r="34" fill={blue} stroke={glow} strokeWidth="2" /></g>
            <text y="8" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="700">{index + 1}</text>
            <Label x={0} y={index % 2 ? 72 : -58} size={15}>{step.title}</Label>
          </g>
        );
      })}
    </Canvas>
  );
}

/** Privacy: a shield with a lock. */
export function PrivacyScene() {
  return (
    <Canvas>
      <circle className="s-breathe" cx="280" cy="200" r="120" fill={glow} opacity=".1" />
      <path d="M280 78c34 26 66 34 98 36v74c0 70-44 108-98 134-54-26-98-64-98-134v-74c32-2 64-10 98-36Z" fill={panel} stroke="#5b7f9c" strokeWidth="3" strokeLinejoin="round" />
      <path className="s-flash" style={at(0.1)} d="M280 78c34 26 66 34 98 36v74c0 70-44 108-98 134-54-26-98-64-98-134v-74c32-2 64-10 98-36Z" stroke={glow} strokeWidth="4" strokeLinejoin="round" />
      <path d="M254 188v-18c0-34 52-34 52 0v18" stroke={light} strokeWidth="8" strokeLinecap="round" />
      <rect x="238" y="186" width="84" height="64" rx="12" fill={light} />
      <path d="M280 210v16" stroke={blue} strokeWidth="8" strokeLinecap="round" />
    </Canvas>
  );
}

/** Not found: the kiosk prints a ticket for a page that does not exist. */
export function NotFoundScene() {
  return (
    <Canvas>
      <g transform="translate(140 40)">
        <Panel x={0} y={0} width={280} height={150} />
        <text x="140" y="38" textAnchor="middle" fill="#b5c9da" fontSize="15" fontWeight="600">Ticket</text>
        <text x="140" y="116" textAnchor="middle" fill="#7ddce7" fontSize="76" fontWeight="700">404</text>
        <Flash x={0} y={0} width={280} height={150} start={0.3} />
      </g>
      <Wire d="M280 190v66" /><Pulse d="M280 256v-66" start={0.13} />
      <g transform="translate(216 256) scale(1.18)"><Kiosk id="missing" /></g>
    </Canvas>
  );
}
