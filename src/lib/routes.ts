import { publishedSolutions } from "../data/solutions";
import { publicCategories, publishedProducts } from "../data/products";
import { publishedProjects } from "../data/projects";
import { hasOrganizations, hasProjects } from "../data/navigation";

/** Everything listed in the sitemap. Empty collections are left out until they have published records. */
export const publicContentPaths = [
  "/", "/about/", "/solutions/", "/products/", "/solar-load-calculator/", "/contact/",
  ...(hasProjects ? ["/projects/"] : []),
  ...(hasOrganizations ? ["/clients-partners/"] : []),
  ...publishedSolutions.map(({ slug }) => `/solutions/${slug}/`),
  ...publicCategories.map(({ id }) => `/products/category/${id}/`),
  ...publishedProducts.map(({ slug }) => `/products/${slug}/`),
  ...publishedProjects.map(({ slug }) => `/projects/${slug}/`),
];
