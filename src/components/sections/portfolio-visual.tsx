import Image from "next/image";

const categoryImages = [
  {
    src: "/images/client-brochure/queue-equipment-v2.webp",
    alt: "Ticket dispenser and service counter displays shown in the supplied queue-management brochure",
    title: "Queue management",
  },
  {
    src: "/images/client-brochure/biometric-terminal-v2.webp",
    alt: "Biometric attendance terminal pictured in the supplied equipment brochure",
    title: "Attendance systems",
  },
  {
    src: "/images/client-brochure/digital-signage-displays-v2.webp",
    alt: "Vertical digital signage displays shown in the supplied brochure",
    title: "Digital signage",
  },
  {
    src: "/images/client-brochure/access-control-equipment.webp",
    alt: "RFID readers and electric locks pictured in the supplied access-control brochure",
    title: "Access control",
  },
];

export function PortfolioVisual() {
  return (
    <figure className="portfolio-visual">
      <div className="portfolio-visual-grid">
        {categoryImages.map((item, index) => (
          <div className="portfolio-visual-tile" key={item.src}>
            <div className="portfolio-visual-image">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                unoptimized
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                sizes="(max-width: 699px) 44vw, (max-width: 1100px) 30vw, 20vw"
                style={{ objectFit: "contain" }}
              />
            </div>
            <span>{item.title}</span>
          </div>
        ))}
      </div>
      <figcaption>
        Equipment pictured in the supplied brochures. Division ownership and current availability are confirmed separately.
      </figcaption>
    </figure>
  );
}
