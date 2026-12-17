import type { NavigationItem } from "@/types/site";
import { publishedProjects } from "./projects";
import { organizations } from "./organizations";

/** Projects and Clients return to the menu and sitemap by themselves once they have published records. */
export const hasProjects = publishedProjects.length > 0;
export const hasOrganizations = organizations.length > 0;

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions/" },
  { label: "Products", href: "/products/" },
  { label: "Solar Calculator", href: "/solar-load-calculator/" },
  ...(hasProjects ? [{ label: "Projects", href: "/projects/" }] : []),
  ...(hasOrganizations ? [{ label: "Clients & Partners", href: "/clients-partners/" }] : []),
  { label: "About Us", href: "/about/" },
  { label: "Contact Us", href: "/contact/" },
];
