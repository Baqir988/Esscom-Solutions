import { categoryImage, publicCategories } from "@/data/products";
import { ApprovedImage } from "@/components/ui/approved-image";

export function CatalogHeroVisual() {
  return (
    <figure className="catalog-hero-visual">
      <div className="catalog-hero-grid">
        {publicCategories.slice(0, 4).map((category) => (
          <div className="catalog-hero-tile" key={category.id}>
            <ApprovedImage
              image={categoryImage(category.id)}
              label={category.title}
              visual={category.visual}
              sizes="(max-width: 699px) 42vw, (max-width: 1099px) 24vw, 18vw"
              eager
            />
            <span>{category.shortTitle}</span>
          </div>
        ))}
      </div>
      <figcaption>Representative product images. Contact us for current availability.</figcaption>
    </figure>
  );
}
