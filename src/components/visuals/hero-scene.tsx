import { Scene } from "./scene";
import { DomeCamera, Flash, Kiosk, Pulse, QueueDisplay, Terminal, Wire } from "./scene-parts";

const fromKiosk = "M146 328v-28h134v-54";
const fromTerminal = "M414 328v-28H280v-54";
const fromCamera = "M482 128v62h-62";

/**
 * Homepage loop, eight seconds long: a ticket is printed, the number moves on,
 * a person is verified by fingerprint, and the camera keeps watching throughout.
 */
export function HeroScene() {
  return (
    <Scene className="hero-scene">
      <svg viewBox="0 0 560 460" fill="none" aria-hidden="true" focusable="false">
        <Wire d={fromKiosk} /><Wire d={fromTerminal} /><Wire d={fromCamera} />
        <Pulse d={fromKiosk} start={0.13} />
        <Pulse d={fromTerminal} start={0.67} />
        <Pulse d={fromCamera} start={0.45} />
        <g transform="translate(140 104)">
          <QueueDisplay id="home" />
          <Flash x={0} y={0} width={280} height={142} start={0.3} />
          <Flash x={0} y={0} width={280} height={142} start={0.84} />
        </g>
        <g transform="translate(482 80)"><DomeCamera id="home" /></g>
        <g transform="translate(92 328)"><Kiosk id="home" /></g>
        <g transform="translate(366 328)"><Terminal /></g>
      </svg>
    </Scene>
  );
}
