import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { catalogItems, categoryImage, publicCategories } from "@/data/products";
import { getSolution, solutionHref } from "@/data/solutions";
import { pageMetadata } from "@/lib/metadata";
import { enquiryHref } from "@/lib/contact";
import { PageHero } from "@/components/ui/page-hero";
import { PrimaryButton, SecondaryButton } from "@/components/ui/buttons";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductGrid } from "@/components/catalog/product-card";
import { ContactCTA } from "@/components/ui/contact-cta";
import { SolarScene } from "@/components/visuals/page-scenes";
import { ApprovedImage } from "@/components/ui/approved-image";

export const dynamicParams = false;
export function generateStaticParams() {
  return publicCategories.map(({ id }) => ({ category: id }));
}
type Props = { params: Promise<{ category: string }> };
const findCategory = async (params: Props["params"]) => {
  const { category: id } = await params;
  return publicCategories.find((item) => item.id === id) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await findCategory(params);
  const title = category.id === "queue-management" ? "Queue Kiosks, Displays & Keypads in Pakistan | ESSCOM" : `${category.title} in Pakistan | ESSCOM`;
  return pageMetadata(title, `${category.description} Request a quote from ESSCOM in Islamabad or Lahore.`, `/products/category/${category.id}/`);
}

export default async function ProductCategoryPage({ params }: Props) {
  const category = await findCategory(params);
  const items = catalogItems.filter((item) => item.categoryId === category.id);
  const solution = getSolution(category.id);
  return (
    <>
      <PageHero
        eyebrow={category.brand ?? "PRODUCT CATEGORY"}
        title={category.title}
        description={category.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products/" },
          { label: category.shortTitle, href: `/products/category/${category.id}/` },
        ]}
        illustration={category.id === "solar-products" ? <SolarScene /> : (
          <div className="photo-stage">
            <figure className="solution-hero-art">
              <ApprovedImage image={categoryImage(category.id)} label={category.title} visual={category.visual} sizes="(max-width: 767px) 90vw, 440px" priority />
            </figure>
          </div>
        )}
        actions={<>
          <PrimaryButton href={enquiryHref({ topic: category.shortTitle })} rel="nofollow">Request a quote</PrimaryButton>
          {solution && <SecondaryButton href={solutionHref(solution.slug)}>Read the {solution.shortTitle} guide</SecondaryButton>}
          {category.id === "solar-products" && <SecondaryButton href="/solar-load-calculator/">Solar load calculator</SecondaryButton>}
        </>}
      />
      <SectionWrapper className="section-white">
        <div className="section-top">
          <SectionHeading eyebrow="PRODUCTS" title={`${items.length} ${items.length === 1 ? "product" : "products"} in ${category.shortTitle}`} />
          {items.filter((item) => item.specs?.length).length > 1 && (
            <Link className="text-link" href={`/products/?category=${category.id}#equipment-catalog`} rel="nofollow">Compare models</Link>
          )}
        </div>
        <ProductGrid items={items} showCategory={false} />
        <Link className="text-link back-catalog-link" href="/products/"><ArrowLeft size={17} aria-hidden="true" /> Back to all products</Link>
      </SectionWrapper>
      <ContactCTA topic={category.shortTitle} title="Need help choosing?" />
    </>
  );
}
