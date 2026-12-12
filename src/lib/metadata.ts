import type { Metadata } from "next";
import { siteConfig } from "../data/site";
import { officialWebsite } from "./publication";
import { deployment } from "./deployment";

/** Search results show about 155-160 characters; cut at a sentence, else a word, so snippets are not truncated mid-thought. */
export function searchDescription(text: string, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [];
  let out = "";
  for (const sentence of sentences) {
    if ((out + sentence).trim().length > max) break;
    out += sentence;
  }
  if (out.trim().length >= 120) return out.trim();
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\s]+$/, "")}…`;
}

export type SocialImage = { url: string; width: number; height: number; alt: string };

/** No invented production origin: canonical URLs are emitted only after configuration. */
export function pageMetadata(title: string, rawDescription: string, path: string, baseUrl: string | null | undefined = deployment.url, image?: SocialImage): Metadata {
  const approvedOrigin = baseUrl === "https://esscom.com.pk" && (!deployment.url || deployment.url === baseUrl);
  const base = approvedOrigin ? officialWebsite(baseUrl ?? undefined) : undefined;
  const canonical = base === "https://esscom.com.pk/" ? new URL(path, base).href : undefined;
  const fullTitle = title.includes("ESSCOM") ? title : `${title} | ${siteConfig.name}`;
  const description = searchDescription(rawDescription);
  const social = image ?? { url: "/images/esscom-og.png", width: 1200, height: 630, alt: "ESSCOM queue management and business technology" };
  const socialUrl = canonical ? new URL(social.url, base).href : undefined;
  return {
    title: { absolute: fullTitle },
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      title: fullTitle, description, type: "website", siteName: siteConfig.name,
      locale: "en_PK", ...(canonical && socialUrl ? { url: canonical, images: [{ url: socialUrl, width: social.width, height: social.height, alt: social.alt }] } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, ...(socialUrl ? { images: [socialUrl] } : {}) },
    robots: {
      index: deployment.indexable,
      follow: deployment.indexable,
      googleBot: { index: deployment.indexable, follow: deployment.indexable },
    },
  };
}
