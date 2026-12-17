import type { EquipmentVisual } from "./solution";

export type VerificationStatus = "approved" | "pending" | "historical-reference" | "profile-reference";
export interface Publication { published: boolean; verificationStatus: VerificationStatus; sourceReference?: string; }
export interface MediaAsset { id?: string; sourceAssetId?: string; src: string; alt: string; width: number; height: number; approved: boolean; kind: "photograph" | "illustration" | "logo" | "brochure-image"; sources?: { src: string; width: number; height: number }[]; sourceReference?: string; caption?: string; websitePlacement?: string; }
export interface Product extends Publication {
 id: string; slug: string; name: string; categoryId: string; description: string; overview: string; benefits: string[]; audience: string; model?: string; keywords: string[]; images: MediaAsset[];
 /** Unverified rows are shown too; `verified` adds a badge once ESSCOM confirms the value. */
 specifications: { label: string; value: string; verified: boolean }[]; relatedProductIds: string[];
 divisionAttribution: "esscom-solutions" | "other-division" | "unconfirmed"; sourcePages: number[];
}
export interface Project extends Publication { id:string; slug:string; title:string; industry:string; solutionIds:string[]; description:string; overview:string; requirement:string; solutionProvided:string; equipment:string[]; scope:string; outcomes:{text:string;verified:boolean}[]; images:MediaAsset[]; location?:string; year?:number; clientName?:string; clientQuote?:{ text:string; name:string; role?:string }; relatedProductIds:string[]; }
export interface BusinessRelationship extends Publication { id:string;name:string;category:string;logo:MediaAsset;website?:string;relationship:"client"|"technology-partner"|"manufacturer"|"historical-reference"; }
export interface CatalogItem { id:string;name:string;description:string;categoryId:string;category:string;keywords:string[];model?:string;visual:EquipmentVisual;image?:MediaAsset;kind:"product"|"equipment-category";href:string;quoteHref?:string; specs?:{label:string;value:string}[]; }
export type CatalogSort="name-asc"|"name-desc"|"category";
export interface CatalogFilters {search:string;category:string;sort:CatalogSort;}
