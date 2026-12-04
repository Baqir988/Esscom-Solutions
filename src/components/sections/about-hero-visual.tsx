import { ApprovedImage } from "@/components/ui/approved-image";
import { getApprovedMedia } from "@/data/media";

const queueReference = getApprovedMedia("brochure-queue");

/** A real ESS-Queue brochure visual, clearly identified as a profile reference. */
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
        ESS-Queue brochure reference · the wider company profile also describes
        other divisions and does not attribute all of its products to ESSCOM.
      </figcaption>
    </figure>
  );
}
