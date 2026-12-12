import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
// Discovered through next.config.ts only when approved products exist.
import { notFound } from "next/navigation";
import { getProduct, publishedProducts } from "@/data/products";
import { getProductCategory } from "@/data/product-categories";
import type { Product } from "@/types/catalog";
import { ProductDetail } from "@/components/catalog/product-detail";
export const dynamicParams = false;
export function generateStaticParams() {
  return publishedProducts.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  return pageMetadata(productSeoTitle(product), productSeoDescription(product), `/products/${product.slug}/`, undefined, productSocialImage(product));
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}

/** Queue equipment is the main focus and targets Islamabad; other products target Pakistan. Kept within about 60 characters. */
function productSeoTitle(product: Product) {
  const place = product.categoryId === "queue-management" ? "Islamabad" : "Pakistan";
  const withPlace = `${product.name} in ${place}`;
  return `${withPlace} | ESSCOM`.length <= 60 ? withPlace : product.name;
}
function productSeoDescription(product: Product) {
  const category = getProductCategory(product.categoryId);
  if (!category || product.divisionAttribution === "other-division") return product.description;
  return `${product.name} from ESSCOM in Islamabad and Lahore. ${category.description} Call or WhatsApp for price and details.`;
}
/** A mid-size WebP copy of the product photo for link previews (Facebook, WhatsApp). */
function productSocialImage(product: Product) {
  const image = product.images[0];
  const source = image?.sources?.find((item) => item.width === 960) ?? image?.sources?.at(-1);
  // Link previews need a reasonably large picture; small catalog scans fall back to the site image.
  return image && source && source.width >= 600 ? { url: source.src, width: source.width, height: source.height, alt: image.alt } : undefined;
}
