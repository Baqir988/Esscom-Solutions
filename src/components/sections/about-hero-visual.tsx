import { ApprovedImage } from "@/components/ui/approved-image";
import { getApprovedMedia } from "@/data/media";

const queueReference = getApprovedMedia("brochure-queue");

/** Approved ESS-Queue brochure image. */
export function AboutHeroVisual() {
  if (!queueReference) return null;

  return (
    <figure className="page-hero-photo">
      <div className="page-hero-photo-frame">
        <ApprovedImage
          image={queueReference}
          label="ESS-Queue Management System"
          visual="queue"
          sizes="(max-width: 699px) 100vw, 42vw"
          priority
        />
      </div>
      <figcaption>
        ESS-Queue Management System
      </figcaption>
    </figure>
  );
}
