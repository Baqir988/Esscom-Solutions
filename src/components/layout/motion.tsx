"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const targets = ".section-heading, .category-tile, .solution-card, .equipment-card, .industry-card, .capability-card, .feature-item, .contact-card, .visual-panel, .use-case-grid article, .process-timeline";
/** Steps appear one after another while the line between them is drawn. */
function drawTimeline(timeline: Element) {
  const sideBySide = timeline.children.length > 1 && (timeline.children[0] as HTMLElement).offsetTop === (timeline.children[1] as HTMLElement).offsetTop;
  Array.from(timeline.children).forEach((step, index) => {
    const delay = index * 220;
    step.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 360, delay, easing: ease, fill: "backwards" });
    step.animate([{ transform: sideBySide ? "scaleX(0)" : "scaleY(0)" }, { transform: "none" }], { duration: 320, delay: delay + 180, easing: "ease-out", fill: "backwards", pseudoElement: "::before" });
  });
}
const ease = "cubic-bezier(0.2, 0.7, 0.3, 1)";

/**
 * Fades content in as it scrolls into view and softens page changes.
 * Content is fully visible in the HTML and is only animated at the moment it appears,
 * so nothing stays hidden without JavaScript or when reduced motion is requested.
 */
export function Motion() {
  const pathname = usePathname();
  const firstPage = useRef(true);
  useEffect(() => {
    const isFirst = firstPage.current;
    firstPage.current = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    if (!isFirst) document.getElementById("main-content")?.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const delay = Math.min(order++, 5) * 60;
        if (entry.target.classList.contains("process-timeline")) {
          drawTimeline(entry.target);
          continue;
        }
        entry.target.animate(
          [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }],
          { duration: 360, delay, easing: ease, fill: "backwards" },
        );
      }
    });
    for (const element of document.querySelectorAll<HTMLElement>(`main :is(${targets})`)) {
      // Anything already on screen stays still.
      if (element.getBoundingClientRect().top > window.innerHeight) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
