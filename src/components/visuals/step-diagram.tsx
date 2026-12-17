"use client";
import { useId, useState } from "react";
import { Camera, CircleCheck, ClipboardList, FileChartColumn, Handshake, HardDrive, Megaphone, Network, ScanFace, Smartphone, Sofa, Ticket, UserPlus, type LucideIcon } from "lucide-react";
import type { DiagramIcon, DiagramStep } from "@/data/diagrams";

const icons: Record<DiagramIcon, LucideIcon> = {
  enroll: UserPlus, scan: ScanFace, verify: CircleCheck, log: ClipboardList, report: FileChartColumn,
  camera: Camera, recorder: HardDrive, network: Network, phone: Smartphone,
  ticket: Ticket, wait: Sofa, call: Megaphone, serve: Handshake,
};

/** A row of connected steps. Pointing at, focusing or tapping a step shows its explanation below. */
export function StepDiagram({ steps, label }: { steps: DiagramStep[]; label: string }) {
  const [active, setActive] = useState(0);
  const panel = useId();
  return (
    <div className="step-diagram visual-panel">
      <ol aria-label={label}>
        {steps.map((step, index) => {
          const Icon = icons[step.icon];
          return (
            <li key={step.title} data-passed={index <= active || undefined}>
              <button
                type="button"
                aria-pressed={index === active}
                aria-controls={panel}
                onClick={() => setActive(index)}
                onFocus={() => setActive(index)}
                onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(index); }}
              >
                <span className="step-icon"><Icon size={26} strokeWidth={1.6} aria-hidden="true" /></span>
                <span>{step.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
      {/* Every explanation shares one grid cell, so the height never changes between steps. */}
      <div className="step-panel" id={panel} aria-live="polite">
        {steps.map((step, index) => (
          <p key={step.title} aria-hidden={index !== active} data-active={index === active || undefined}>
            <strong>{index + 1}. {step.title}.</strong> {step.description}
          </p>
        ))}
      </div>
    </div>
  );
}
