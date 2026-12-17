import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { catalogItems, categoryImage, publicCategories } from "@/data/products";
import { ApprovedImage } from "@/components/ui/approved-image";

export function ProductCategoryDirectory({ limit }: { limit?: number }) {
  return (
    <div className="category-directory">
      {publicCategories.slice(0, limit).map((category) => {
        const count = catalogItems.filter((item) => item.categoryId === category.id).length;
        return (
          <Link className="category-tile" href={`/products/category/${category.id}/`} key={category.id}>
            <div className="category-tile-visual">
              <ApprovedImage image={categoryImage(category.id)} label={category.title} visual={category.visual} sizes="(max-width: 699px) 50vw, (max-width: 1099px) 33vw, 25vw" />
            </div>
            <div className="category-tile-copy">
              <div><h3>{category.shortTitle}</h3><span className="micro-label">{count} {count === 1 ? "product" : "products"}</span></div>
              <span className="category-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
            </div>
            <p>{category.description}</p>
          </Link>
        );
      })}
    </div>
  );
}
