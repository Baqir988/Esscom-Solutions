import { siteConfig } from "@/data/site";
import { deployment } from "@/lib/deployment";

/** Only company details published on the site are included in this graph. */
export function organizationStructuredData() {
  if (!deployment.indexable || deployment.url !== "https://esscom.com.pk") return undefined;

  const organizationId = `${deployment.url}/#organization`;
  const locations = (siteConfig.contact.offices ?? []).flatMap((office) => {
    const city = office.name.includes("Islamabad") ? "Islamabad" : office.name.includes("Lahore") ? "Lahore" : undefined;
    if (!city) return [];
    const streetAddress = office.address.replace(new RegExp(`\\.?\\s*${city}\\.?$`, "i"), "").trim();
    return [{
      "@type": "LocalBusiness",
      "@id": `${deployment.url}/#${city.toLowerCase()}-office`,
      name: siteConfig.name,
      url: `${deployment.url}/contact/`,
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
      parentOrganization: { "@id": organizationId },
      address: {
        "@type": "PostalAddress",
        streetAddress,
        addressLocality: city,
        addressCountry: "PK",
      },
    }];
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.name,
        url: deployment.url,
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
      },
      { "@type": "WebSite", "@id": `${deployment.url}/#website`, name: siteConfig.name, url: deployment.url, publisher: { "@id": organizationId } },
      ...locations,
    ],
  };
}
