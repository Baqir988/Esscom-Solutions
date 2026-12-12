import { siteConfig } from "@/data/site";
import { deployment } from "@/lib/deployment";

/** Only company details published on the site are included in this graph. */
export function organizationStructuredData() {
  if (!deployment.indexable || deployment.url !== "https://esscom.com.pk") return undefined;

  const organizationId = `${deployment.url}/#organization`;
  const regions: Record<string, string> = { Islamabad: "Islamabad Capital Territory", Lahore: "Punjab" };
  const sameAs = siteConfig.socialLinks.map((link) => link.url);
  const openingHoursSpecification = siteConfig.openingHours.map((row) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: row.days,
    opens: row.opens,
    closes: row.closes,
  }));
  const locations = (siteConfig.contact.offices ?? []).flatMap((office) => {
    const city = office.name.includes("Islamabad") ? "Islamabad" : office.name.includes("Lahore") ? "Lahore" : undefined;
    if (!city) return [];
    const streetAddress = office.address.replace(new RegExp(`\\.?\\s*${city}\\.?$`, "i"), "").trim();
    return [{
      "@type": "LocalBusiness",
      "@id": `${deployment.url}/#${city.toLowerCase()}-office`,
      name: `${siteConfig.name} ${city}`,
      description: city === "Islamabad"
        ? "ESSCOM head office in Islamabad for queue management systems and business technology."
        : "ESSCOM Lahore office for queue management systems and business technology.",
      url: `${deployment.url}/contact/`,
      image: `${deployment.url}/images/esscom-og.png`,
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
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
        alternateName: "ESSCom Solutions",
        url: deployment.url,
        description: siteConfig.description,
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
        areaServed: { "@type": "Country", name: "Pakistan" },
        ...(sameAs.length ? { sameAs } : {}),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: siteConfig.contact.phone,
          email: siteConfig.contact.email,
          areaServed: "PK",
        },
      },
      { "@type": "WebSite", "@id": `${deployment.url}/#website`, name: siteConfig.name, url: deployment.url, publisher: { "@id": organizationId } },
      ...locations,
    ],
  };
}
