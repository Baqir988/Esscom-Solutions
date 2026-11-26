import type { MediaAsset } from "@/types/catalog";

/**
 * Images supplied directly for the website by the company representative.
 * These are cropped from supplied brochure scans; captions distinguish the
 * historical brochure references from current stock or division claims.
 */
export const approvedMedia: Record<string, MediaAsset> = {
  "brochure-queue": {
    id: "brochure-queue",
    src: "/images/client-brochure/queue-equipment-v2.webp",
    alt: "Ticket counter displays and a queue ticket dispenser shown in the supplied ESS-Queue brochure",
    width: 440,
    height: 590,
    approved: true,
    kind: "brochure-image",
    sourceReference: "Client-supplied ESS-Queue Management System brochure image",
    caption: "Brochure equipment reference · current model availability requires confirmation",
    websitePlacement: "Queue management category and solution",
  },
  "brochure-biometric": {
    id: "brochure-biometric",
    src: "/images/client-brochure/biometric-terminal-v2.webp",
    alt: "Biometric attendance terminal pictured in the supplied equipment brochure",
    width: 190,
    height: 150,
    approved: true,
    kind: "brochure-image",
    sourceReference: "Client-supplied ESTEE biometric attendance brochure image",
    caption: "Brochure equipment reference · division attribution and current availability require confirmation",
    websitePlacement: "Biometric attendance category",
  },
  "brochure-access-control": {
    id: "brochure-access-control",
    src: "/images/client-brochure/access-control-equipment.webp",
    alt: "RFID readers, identification cards and electric locks shown in the supplied access-control brochure",
    width: 425,
    height: 430,
    approved: true,
    kind: "brochure-image",
    sourceReference: "Client-supplied ESTEE access-control brochure image",
    caption: "Brochure equipment reference · division attribution and current availability require confirmation",
    websitePlacement: "Biometric and access-control category",
  },
  "brochure-digital-signage": {
    id: "brochure-digital-signage",
    src: "/images/client-brochure/digital-signage-displays-v2.webp",
    alt: "Vertical digital-signage displays pictured in the supplied brochure",
    width: 195,
    height: 190,
    approved: true,
    kind: "brochure-image",
    sourceReference: "Client-supplied digital-signage brochure image",
    caption: "Brochure equipment reference · division attribution and current availability require confirmation",
    websitePlacement: "Digital signage category and solution",
  },
};
export const mediaPlacements: { solutions: Record<string, string>; equipment: Record<string, string> } = {
  solutions: {
    "biometric-access-control": "brochure-biometric",
    "queue-management": "brochure-queue",
    "digital-signage": "brochure-digital-signage",
  },
  equipment: {
    "rfid-reader": "brochure-access-control",
    "electric-lock": "brochure-access-control",
  },
};
export function getApprovedMedia(id?: string): MediaAsset | undefined {
  const media = id ? approvedMedia[id] : undefined;
  return media?.approved ? media : undefined;
}
export function solutionMedia(slug: string) { return getApprovedMedia(mediaPlacements.solutions[slug]); }
export function equipmentMedia(id: string) { return getApprovedMedia(mediaPlacements.equipment[id]); }

export const categoryMedia: Record<string, string> = {
  "biometric-access-control": "brochure-biometric",
  "queue-management": "brochure-queue",
  "digital-signage": "brochure-digital-signage",
};
