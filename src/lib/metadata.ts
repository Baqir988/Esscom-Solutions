import type { Metadata } from "next";
import { siteConfig } from "../data/site";
import { officialWebsite } from "./publication";
import { deployment } from "./deployment";

/** No invented production origin: canonical URLs are emitted only after configuration. */
export function pageMetadata(title: string, description: string, path: string, baseUrl: string | null | undefined = deployment.url): Metadata {
  const approvedOrigin = baseUrl === "https://esscom.com.pk" && (!deployment.url || deployment.url === baseUrl);
  const base = approvedOrigin ? officialWebsite(baseUrl ?? undefined) : undefined;
  const canonical = base === "https://esscom.com.pk/" ? new URL(path, base).href : undefined;
  const fullTitle = title.includes("ESSCOM") ? title : `${title} | ${siteConfig.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      title: fullTitle, description, type: "website", siteName: siteConfig.name,
      locale: "en_PK", ...(canonical ? { url: canonical, images: [{ url: new URL("/images/esscom-og.png", base).href, width: 1200, height: 630, alt: "ESSCOM queue management and business technology" }] } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, ...(canonical ? { images: [new URL("/images/esscom-og.png", base).href] } : {}) },
    robots: {
      index: deployment.indexable,
      follow: deployment.indexable,
      googleBot: { index: deployment.indexable, follow: deployment.indexable },
    },
  };
}
