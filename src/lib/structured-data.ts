import { siteConfig } from "@/data/site";
import { deployment } from "@/lib/deployment";
import { getProductCategory } from "@/data/product-categories";
import type { Product } from "@/types/catalog";
import type { Solution } from "@/types/solution";

/** Only company details published on the site are included in this graph. */
export function organizationStructuredData() {
  if (!deployment.indexable || deployment.url !== "https://esscom.com.pk") return undefined;

  const organizationId = `${deployment.url}/#organization`;
  const regions: Record<string, string> = { Islamabad: "Islamabad Capital Territory", Lahore: "Punjab" };
  const sameAs = [...new Set([...siteConfig.socialLinks.map((link) => link.url), ...siteConfig.searchProfiles])];
  const openingHoursSpecification = siteConfig.openingHours.map((row) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: row.days,
    opens: row.opens,
    closes: row.closes,
  }));
  const locations = (siteConfig.contact.offices ?? []).flatMap((office) => {
    const { city } = office;
    if (!city) return [];
    const streetAddress = office.address.replace(new RegExp(`\\.?\\s*${city}\\.?$`, "i"), "").trim();
    return [{
      "@type": "LocalBusiness",
      "@id": `${deployment.url}/#${city.toLowerCase()}-office`,
      name: `${siteConfig.name} ${city}`,
      ...(office.mapsUrl ? { hasMap: office.mapsUrl } : {}),
      description: city === "Islamabad"
        ? "ESSCOM main office in Islamabad for queue management, biometric attendance and CCTV systems."
        : "ESSCOM Lahore office for queue management, biometric attendance and CCTV systems.",
      url: `${deployment.url}/contact/`,
      image: `${deployment.url}/images/esscom-og.png`,
      telephone: siteConfig.contact.phone,
      ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
      parentOrganization: { "@id": organizationId },
      address: {
        "@type": "PostalAddress",
        streetAddress,
        addressLocality: city,
        addressRegion: regions[city],
        addressCountry: "PK",
      },
      areaServed: { "@type": "City", name: city },
      ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
      ...(sameAs.length ? { sameAs } : {}),
    }];
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.name,
        alternateName: "ESSCOM Solutions",
        url: deployment.url,
        description: siteConfig.description,
        telephone: siteConfig.contact.phone,
        ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
        areaServed: { "@type": "Country", name: "Pakistan" },
        knowsAbout: ["Queue management system", "Queue ticket kiosk", "Queue counter display", "Biometric attendance", "CCTV surveillance"],
        ...(sameAs.length ? { sameAs } : {}),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: siteConfig.contact.phone,
          ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
          areaServed: "PK",
        },
      },
      { "@type": "WebSite", "@id": `${deployment.url}/#website`, name: siteConfig.name, url: deployment.url, publisher: { "@id": organizationId } },
      ...locations,
    ],
  };
}

/** Product data without price, stock or reviews, because ESSCOM quotes each enquiry individually. */
export function productStructuredData(product: Product) {
  if (!deployment.indexable || !deployment.url) return undefined;
  const origin = deployment.url;
  const image = product.images[0];
  const largest = image?.sources?.at(-1)?.src ?? image?.src;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${origin}/products/${product.slug}/#product`,
    name: product.name,
    description: product.overview,
    url: `${origin}/products/${product.slug}/`,
    category: getProductCategory(product.categoryId)?.title,
    ...(largest ? { image: `${origin}${largest}` } : {}),
    ...(product.model ? { model: product.model } : {}),
    // Only owner-confirmed values are stated as facts to search engines.
    additionalProperty: product.specifications.filter((spec) => spec.verified).map((spec) => ({ "@type": "PropertyValue", name: spec.label, value: spec.value })),
  };
}

export function solutionStructuredData(solution: Solution) {
  if (!deployment.indexable || !deployment.url) return undefined;
  const origin = deployment.url;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: solution.title,
      serviceType: solution.title,
      description: solution.metaDescription,
      url: `${origin}/solutions/${solution.slug}/`,
      provider: { "@id": `${origin}/#organization` },
      areaServed: { "@type": "Country", name: "Pakistan" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: solution.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
    },
  ];
}
