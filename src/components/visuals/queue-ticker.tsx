"use client";
import { useEffect, useRef } from "react";
import { firstCounter, firstNumber, formatCounter, formatNumber, nextCounter, nextNumber } from "@/lib/queue-number";

/**
 * "Now serving" numbers that roll to the next value once per cycle.
 *
 * CSS rolls the current value out and the next one in. When the CSS cycle restarts, the text moves on by one
 * in the same frame, so the change is invisible. Using the CSS clock instead of a timer keeps the number
 * in step with the rest of the scene, and it stops whenever the scene is paused.
 */
export function QueueTicker({ id }: { id: string }) {
  const group = useRef<SVGGElement>(null);
  useEffect(() => {
    const element = group.current;
    const clock = element?.querySelector(".roll-out");
    if (!element || !clock) return;
    let number = firstNumber;
    let counter = firstCounter;
    const advance = (event: Event) => {
      if (event.target !== clock) return;
      number = nextNumber(number);
      counter = nextCounter(counter);
      const values = [formatNumber(number), formatCounter(counter), formatNumber(nextNumber(number)), formatCounter(nextCounter(counter))];
      element.querySelectorAll("text").forEach((text, index) => { text.textContent = values[index]; });
    };
    element.addEventListener("animationiteration", advance);
    return () => element.removeEventListener("animationiteration", advance);
  }, []);
  return (
    <>
      <clipPath id={`${id}-window`}><rect x="-4" y="-52" width="260" height="66" /></clipPath>
      <g ref={group} clipPath={`url(#${id}-window)`} className="scene-digits">
        <g className="roll-out"><text fill="#7ddce7">{formatNumber(firstNumber)}</text><text x="146" fill="#fff">{formatCounter(firstCounter)}</text></g>
        <g className="roll-in"><text fill="#7ddce7">{formatNumber(nextNumber(firstNumber))}</text><text x="146" fill="#fff">{formatCounter(nextCounter(firstCounter))}</text></g>
      </g>
    </>
  );
}
