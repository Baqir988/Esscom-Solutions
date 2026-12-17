import { BadgeCheck, Check } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/types/catalog";
import { getProductCategory } from "@/data/product-categories";
import { relatedProducts, toProductCard, productHref } from "@/data/products";
import { getSolution, solutionHref } from "@/data/solutions";
import { contactActions, enquiryHref } from "@/lib/contact";
import { productStructuredData } from "@/lib/structured-data";
import { PageHero } from "@/components/ui/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { MediaGallery } from "@/components/ui/media-gallery";
import { PrimaryButton } from "@/components/ui/buttons";
import { ContactActions } from "@/components/ui/contact-actions";
import { JsonLd } from "@/components/ui/json-ld";
import { ProductGrid } from "./product-card";

export function ProductDetail({ product }: { product: Product }) {
  const category = getProductCategory(product.categoryId)!;
  const solution = getSolution(product.categoryId);
  const related = relatedProducts(product);
  const specs = product.specifications;
  const inquiry = { kind: "product" as const, name: product.name };
  return (
    <>
      <JsonLd data={productStructuredData(product)} />
      <PageHero
        title={product.name}
        eyebrow={category.shortTitle}
        description={product.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products/" },
          { label: category.shortTitle, href: `/products/category/${category.id}/` },
          { label: product.name, href: productHref(product.slug) },
        ]}
        actions={<>
          <PrimaryButton href={enquiryHref({ product: product.name })} rel="nofollow">Request a quote</PrimaryButton>
          {specs.length > 0 && <Link className="button button-secondary" href="#specifications">See specifications</Link>}
        </>}
        illustration={
          <div className="page-hero-gallery photo-stage">
            <MediaGallery key={product.id} title={product.name} images={product.images} visual={toProductCard(product).visual} />
          </div>
        }
      />
      <SectionWrapper className="section-white">
        <div className="split-layout product-overview">
          <div className="editorial-copy">
            <SectionHeading eyebrow="OVERVIEW" title="What it does" />
            <p>{product.overview}</p>
            {(product.model || category.brand) && (
              <p className="product-facts">
                {product.model && <span><strong>Model:</strong> {product.model}</span>}
                {category.brand && <span><strong>Range:</strong> {category.brand}</span>}
              </p>
            )}
          </div>
          <div className="benefit-panel">
            {product.benefits.length > 0 && <>
              <h2>Why choose it</h2>
              <ul>{product.benefits.map((benefit) => <li key={benefit}><Check size={18} aria-hidden="true" />{benefit}</li>)}</ul>
            </>}
            {product.audience && <p><strong>Best for:</strong> {product.audience}</p>}
            {solution && <Link className="text-link" href={solutionHref(solution.slug)}>Read the {solution.shortTitle} guide</Link>}
          </div>
        </div>
      </SectionWrapper>
      {specs.length > 0 && (
        <SectionWrapper id="specifications">
          <SectionHeading eyebrow="SPECIFICATIONS" title="Technical details" />
          <table className="specification-table">
            <caption className="sr-only">Technical specifications for {product.name}</caption>
            <tbody>
              {specs.map((spec) => (
                <tr key={spec.label}>
                  <th scope="row">{spec.label}</th>
                  <td>
                    {spec.value}
                    {spec.verified && <span className="verified-badge"><BadgeCheck size={14} aria-hidden="true" />Verified</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="spec-note">Specifications may vary by model. Contact us to confirm before ordering.</p>
        </SectionWrapper>
      )}
      <SectionWrapper className={specs.length ? "section-white" : undefined}>
        <aside className="inquiry-panel">
          <h2>Get a price for {product.name}</h2>
          <p>Send us the quantity, your city and how you plan to use it. We will reply with the details and a quotation.</p>
          <div className="hero-actions">
            <PrimaryButton href={enquiryHref({ product: product.name })} rel="nofollow">Request a quote for this product</PrimaryButton>
            {contactActions(inquiry).length > 0 && <ContactActions inquiry={inquiry} secondary />}
          </div>
        </aside>
      </SectionWrapper>
      {related.length > 0 && (
        <SectionWrapper className={specs.length ? undefined : "section-white"}>
          <div className="section-top">
            <SectionHeading eyebrow="RELATED PRODUCTS" title={`More in ${category.shortTitle}`} />
            <Link className="text-link" href={`/products/category/${category.id}/`}>View the whole category</Link>
          </div>
          <ProductGrid items={related.map(toProductCard)} showCategory={false} />
        </SectionWrapper>
      )}
    </>
  );
}
