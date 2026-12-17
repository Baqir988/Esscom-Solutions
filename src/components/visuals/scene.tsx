"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Frame for a looping illustration.
 *
 * All movement is CSS (see src/app/scenes.css) on one shared cycle, so the parts cannot drift apart.
 * The loop pauses while it is off screen or the tab is hidden and carries on from the same point.
 * Visitors can stop it themselves, which WCAG 2.2.2 requires for movement longer than five seconds.
 */
export function Scene({ children, className = "" }: { children: ReactNode; className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [stopped, setStopped] = useState(false);
  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    let onScreen = true;
    const apply = () => element.toggleAttribute("data-idle", !onScreen || document.hidden);
    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; apply(); });
    observer.observe(element);
    document.addEventListener("visibilitychange", apply);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", apply);
    };
  }, []);
  return (
    <div ref={frame} className={`scene ${className}`} data-stopped={stopped || undefined}>
      <div className="scene-backdrop" aria-hidden="true"><i /><i /><i /></div>
      {children}
      <button type="button" className="scene-toggle" aria-label={stopped ? "Play animation" : "Pause animation"} onClick={() => setStopped(!stopped)}>
        {stopped ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}
