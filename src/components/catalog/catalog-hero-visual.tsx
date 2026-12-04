import { featuredCatalogItems } from "@/data/products";
import { ApprovedImage } from "@/components/ui/approved-image";

/** Profile-sourced category images, presented as references rather than an exact current range. */
export function CatalogHeroVisual() {
  const items = featuredCatalogItems.slice(0, 4);

  if (!items.length) return null;

  return (
    <figure className="catalog-hero-visual">
      <div className="catalog-hero-grid">
        {items.map((item) => (
          <div className="catalog-hero-tile" key={item.id}>
            <ApprovedImage
              image={item.image}
              label={item.name}
              visual={item.visual}
              sizes="(max-width: 699px) 42vw, (max-width: 1099px) 24vw, 18vw"
              priority
            />
            <span>{item.category}</span>
          </div>
        ))}
      </div>
      <figcaption>
        Representative equipment pictured in the supplied company profile. These
        images do not confirm current stock or ESSCOM division ownership.
      </figcaption>
    </figure>
  );
}
