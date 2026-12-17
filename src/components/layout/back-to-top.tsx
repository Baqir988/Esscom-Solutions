"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Appears once the visitor is well down a long page. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 1.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      className="back-to-top"
      hidden={!visible}
      aria-label="Back to top"
      onClick={() => {
        document.getElementById("main-content")?.focus({ preventScroll: true });
        window.scrollTo({ top: 0 });
      }}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}
