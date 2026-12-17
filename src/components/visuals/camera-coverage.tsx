"use client";
import { useId, useState } from "react";
import { coneOf, layouts } from "@/lib/camera-plan";

/** Top-down example plans. Cameras can be switched on and off to see which areas they cover. */
export function CameraCoverage() {
  const [layoutId, setLayoutId] = useState(layouts[0].id);
  const [off, setOff] = useState<string[]>([]);
  const clipId = useId().replace(/[^\w-]/g, "");
  const layout = layouts.find((item) => item.id === layoutId) ?? layouts[0];
  const key = (camera: string) => `${layout.id}-${camera}`;
  const isOn = (camera: string) => !off.includes(key(camera));
  const toggle = (camera: string) => setOff(isOn(camera) ? [...off, key(camera)] : off.filter((item) => item !== key(camera)));
  const on = layout.cameras.filter((camera) => isOn(camera.name));
  return (
    <div className="coverage visual-panel">
      <div className="filter-chips" role="group" aria-label="Example site">
        {layouts.map((item) => (
          <button type="button" className="chip" key={item.id} aria-pressed={item.id === layout.id} onClick={() => setLayoutId(item.id)}>{item.name}</button>
        ))}
      </div>
      <div className="coverage-grid">
        <svg viewBox="10 10 380 260" role="img" aria-label={`${layout.name} plan seen from above. ${on.length ? `Cameras on: ${on.map((camera) => `${camera.name}, covering ${camera.covers}`).join("; ")}.` : "All cameras are off."}`}>
          <defs>
            {layout.rooms.map((room, index) => (
              <clipPath id={`${clipId}-${index}`} key={room.name}><rect x={room.x} y={room.y} width={room.width} height={room.height} /></clipPath>
            ))}
          </defs>
          {layout.rooms.map((room) => (
            <rect key={room.name} x={room.x} y={room.y} width={room.width} height={room.height} className={room.outdoor ? "plan-yard" : "plan-room"} />
          ))}
          {layout.cameras.map((camera) => (
            <g key={key(camera.name)} clipPath={`url(#${clipId}-${layout.rooms.findIndex((room) => room.name === camera.room)})`}>
              <path d={coneOf(camera)} className="plan-cone" data-off={!isOn(camera.name) || undefined} />
            </g>
          ))}
          {layout.rooms.map((room) => (
            <text key={room.name} x={room.x + room.width / 2} y={room.y + room.height / 2 + 5} textAnchor="middle" className="plan-label">{room.name}</text>
          ))}
          {layout.cameras.map((camera, index) => (
            <g key={key(camera.name)} className="plan-camera" data-off={!isOn(camera.name) || undefined} transform={`translate(${camera.x} ${camera.y})`} onClick={() => toggle(camera.name)}>
              <circle r="18" className="plan-hit" />
              <circle r="10" />
              <text y="4" textAnchor="middle">{index + 1}</text>
            </g>
          ))}
        </svg>
        <div>
          <p className="coverage-count" role="status"><strong>{on.length}</strong> of {layout.cameras.length} cameras on</p>
          <ol className="camera-list">
            {layout.cameras.map((camera, index) => (
              <li key={key(camera.name)}>
                <button type="button" role="switch" aria-checked={isOn(camera.name)} onClick={() => toggle(camera.name)}>
                  <span className="camera-number" aria-hidden="true">{index + 1}</span>
                  <span><strong>{camera.name}</strong><small>Covers {camera.covers}</small></span>
                  <span className="switch" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="visual-note">Example plans only. Real coverage depends on the camera, its lens, the height and the light on your site.</p>
    </div>
  );
}
