"use client";
import { useId, useRef, useState } from "react";
import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import type { MediaAsset } from "@/types/catalog";
import type { EquipmentVisual } from "@/types/solution";
import { ApprovedImage } from "./approved-image";

export function MediaGallery({ images, title, visual }: { images: MediaAsset[]; title: string; visual?: EquipmentVisual }) {
  const approved = images.filter((image) => image.approved);
  const [selected, setSelected] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const enlargeRef = useRef<HTMLButtonElement>(null);
  const current = approved[selected] ?? approved[0];
  const panelId = useId();
  // Small catalogue scans only look worse when enlarged.
  const canEnlarge = !!current && current.width >= 600;
  return (
    <div className="media-gallery">
      <figure className="gallery-main" id={panelId}>
        <ApprovedImage
          key={current?.src ?? "fallback"}
          image={current}
          label={title}
          visual={visual}
          sizes="(max-width: 767px) 100vw, 50vw"
          priority
        />
        {canEnlarge && (
          <button
            ref={enlargeRef}
            type="button"
            className="icon-button gallery-enlarge"
            aria-label={`Enlarge picture of ${title}`}
            onClick={() => { setZoomed(false); setEnlarged(true); dialogRef.current?.showModal(); }}
          >
            <Maximize2 size={18} aria-hidden="true" />
          </button>
        )}
        {approved.length > 1 && <figcaption aria-live="polite">Picture {selected + 1} of {approved.length}</figcaption>}
      </figure>
      {approved.length > 1 && (
        <div className="gallery-thumbnails" role="group" aria-label={`${title} pictures`}>
          {approved.map((image, index) => (
            <button
              type="button"
              key={image.src}
              aria-label={`Show picture ${index + 1}: ${image.alt}`}
              aria-pressed={index === selected}
              aria-controls={panelId}
              onClick={() => setSelected(index)}
            >
              <ApprovedImage image={{ ...image, alt: "" }} label={`Picture ${index + 1}`} sizes="90px" />
            </button>
          ))}
        </div>
      )}
      {canEnlarge && (
        <dialog
          ref={dialogRef}
          className="lightbox"
          aria-label={`Enlarged picture of ${title}`}
          // Safari does not focus a button on click, so the browser cannot restore focus by itself.
          onClose={() => { setEnlarged(false); enlargeRef.current?.focus(); }}
          onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        >
          <div className="lightbox-toolbar">
            <button type="button" className="icon-button" aria-pressed={zoomed} aria-label={zoomed ? "Zoom out" : "Zoom in"} onClick={() => setZoomed(!zoomed)}>
              {zoomed ? <ZoomOut size={20} aria-hidden="true" /> : <ZoomIn size={20} aria-hidden="true" />}
            </button>
            <form method="dialog"><button className="icon-button" aria-label="Close picture"><X size={20} aria-hidden="true" /></button></form>
          </div>
          {/* The large file is only requested after the visitor asks for it. */}
          <div className="lightbox-stage" data-zoomed={zoomed || undefined} tabIndex={0} role="group" aria-label="Picture, scroll to move when zoomed in">
            {enlarged && <ApprovedImage image={current} label={title} sizes={zoomed ? "200vw" : "95vw"} priority />}
          </div>
        </dialog>
      )}
    </div>
  );
}
