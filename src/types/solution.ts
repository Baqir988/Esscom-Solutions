export type SolutionIconName =
  "camera" | "fingerprint" | "queue" | "pos" | "display" | "network";
export type EquipmentVisual =
  "camera" | "biometric" | "rfid" | "queue" | "pos" | "display";
export type ContentPoint = { title: string; description: string };
export type FAQ = { question: string; answer: string };
export type EquipmentCategory = ContentPoint & {
  id: string;
  visual: EquipmentVisual;
};
export interface Solution {
  slug: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  metaDescription: string;
  /** Search-result title; falls back to `title`. Keep under about 50 characters (" | ESSCOM" is added). */
  seoTitle?: string;
  heroTitle: string;
  /** Part of `heroTitle` shown in cyan. */
  heroHighlight?: string;
  heroDescription: string;
  visual: EquipmentVisual;
  icon: SolutionIconName;
  /** One short line for the Solutions menu. */
  menuText?: string;
  overview: string[];
  features: ContentPoint[];
  equipment: EquipmentCategory[];
  applications: ContentPoint[];
  benefits: ContentPoint[];
  considerations: string[];
  faqs: FAQ[];
  /** Section titles that name the system; generic titles are used when missing. */
  headings?: Partial<Record<"overview" | "features" | "equipment" | "applications" | "benefits" | "faqs", string>>;
  /** What changes the price. General guidance only, never invented prices. */
  priceGuide?: { title: string; description: string; points: ContentPoint[] };
  relatedSlugs: string[];
  sourceReference: string;
  published: boolean;
}
export type SolutionNavigation = {
  slug: string;
  shortTitle: string;
  menuText?: string;
  icon: SolutionIconName;
  href: string;
};
