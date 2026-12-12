import { publishedSolutions } from "../data/solutions";
import { publishedProducts } from "../data/products";
import { publishedProjects } from "../data/projects";
import { productCategories } from "../data/product-categories";

export const publicContentPaths = [
  "/", "/about/", "/solutions/", "/products/", "/projects/", "/clients-partners/", "/contact/", "/privacy/",
  ...publishedSolutions.map(({ slug }) => `/solutions/${slug}/`),
  ...publishedProducts.map(({ slug }) => `/products/${slug}/`),
  ...productCategories.map(({ id }) => `/products/category/${id}/`),
  ...publishedProjects.map(({ slug }) => `/projects/${slug}/`),
];
