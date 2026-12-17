import type { EquipmentVisual } from "@/types/solution";

/** Internal only: which group division the company profile places this category under. Never rendered. */
export type ProductAttribution = "esscom-confirmed" | "other-division" | "unconfirmed";
export interface ProductCategory {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  /** One short line for the Products menu. */
  menuText: string;
  visual: EquipmentVisual;
  sourcePages: number[];
  attribution: ProductAttribution;
  /** Range name shown on the product page, only where the product carries its own brand. */
  brand?: string;
}

const profileFabricationPages = [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];

/**
 * All known categories. Pages must use `publicCategories` from ./products instead:
 * a category with no public products is never rendered, linked or added to the sitemap.
 */
export const productCategories: ProductCategory[] = [
  { id: "biometric-access-control", title: "Biometric Attendance & Access Control", shortTitle: "Attendance & Access", description: "Fingerprint, face and card terminals for staff attendance, with locks and readers for controlled doors.", menuText: "Fingerprint, face and card terminals", visual: "biometric", sourcePages: [12, 13, 14, 15, 16], attribution: "unconfirmed" },
  { id: "queue-management", title: "Queue Management Equipment", shortTitle: "Queue Management", description: "Ticket kiosks, counter displays and operator keypads that keep service halls calm and organised.", menuText: "Ticket kiosks, displays and keypads", visual: "queue", sourcePages: [20, 21, 30, 31], attribution: "esscom-confirmed" },
  { id: "cctv-surveillance", title: "CCTV & Surveillance", shortTitle: "CCTV & Surveillance", description: "Indoor and outdoor cameras, video recorders and monitoring equipment for homes, shops and large sites.", menuText: "Cameras, recorders and monitors", visual: "camera", sourcePages: [22, 23, 24], attribution: "unconfirmed" },
  { id: "pos-retail", title: "Point-of-Sale & Retail Equipment", shortTitle: "POS & Retail", description: "POS terminals, cash registers, barcode scanners, receipt printers and cash drawers for faster checkout.", menuText: "Terminals, scanners and printers", visual: "pos", sourcePages: [19], attribution: "unconfirmed" },
  { id: "digital-signage", title: "Digital Signage & LED Displays", shortTitle: "Digital Signage", description: "Indoor and outdoor LED and SMD screens for advertising, announcements and public information.", menuText: "Indoor and outdoor LED screens", visual: "display", sourcePages: [28, 29], attribution: "unconfirmed" },
  { id: "physical-security", title: "Gates, Barriers & Physical Security", shortTitle: "Gates & Barriers", description: "Sliding gates, turnstiles, road blockers and parking barriers for controlling people and vehicles.", menuText: "Turnstiles, barriers and sliding gates", visual: "rfid", sourcePages: [5, ...profileFabricationPages], attribution: "other-division" },
  { id: "solar-products", title: "Solar Products & Accessories", shortTitle: "Solar Products", description: "Solar panels and mounting structures for homes, businesses and farms.", menuText: "Panels and mounting structures", visual: "display", sourcePages: [25, 27], attribution: "other-division", brand: "Techno Solar" },
  { id: "power-backup", title: "Power & Backup Equipment", shortTitle: "Power & Backup", description: "Generators and sealed batteries that keep essential equipment running during power cuts.", menuText: "Generators and sealed batteries", visual: "display", sourcePages: [12, 25], attribution: "unconfirmed" },
  { id: "it-communications", title: "IT & Communication Equipment", shortTitle: "IT & Communication", description: "Telephone exchanges, networking, laptops and conference equipment for connected offices.", menuText: "Telephones, laptops and networking", visual: "pos", sourcePages: [4, 10, 11, 12], attribution: "unconfirmed" },
  { id: "office-presentation", title: "Office & Presentation Equipment", shortTitle: "Office & Presentation", description: "Projectors, screens, paper shredders and fire alarm equipment for offices and institutions.", menuText: "Projectors, screens and shredders", visual: "pos", sourcePages: [4, 12], attribution: "unconfirmed" },
  { id: "smart-lockers", title: "Smart Lockers", shortTitle: "Smart Lockers", description: "Electronic lockers for secure parcel collection and shared storage.", menuText: "Parcel and storage lockers", visual: "rfid", sourcePages: [18], attribution: "other-division", brand: "Technovation" },
  { id: "cnc-fabrication", title: "CNC Cutting & Fabrication Services", shortTitle: "CNC & Fabrication", description: "CNC laser cutting and metal fabrication services.", menuText: "Laser cutting and metalwork", visual: "camera", sourcePages: [26, ...profileFabricationPages], attribution: "other-division", brand: "Wallers" },
];
export const getProductCategory = (id: string) => productCategories.find((item) => item.id === id);
