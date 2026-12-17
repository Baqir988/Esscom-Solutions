import type { NextConfig } from "next";
import { hiddenCategories, publishedProducts } from "./src/data/products";
import { publishedProjects } from "./src/data/projects";

/** Pages that used to be public: an internal camera note and the solar load-example appliances. */
const removedProducts = [
  "unmapped-es-camera-models", "television", "air-conditioner", "microwave-oven",
  "electric-motor", "water-heater", "refrigerator", "washing-machine",
];

const nextConfig: NextConfig = {
  // Product and project detail templates become routes only when there are published records.
  pageExtensions: [
    "tsx",
    "ts",
    "jsx",
    "js",
    ...(publishedProducts.length ? ["product.tsx"] : []),
    ...(publishedProjects.length ? ["project.tsx"] : []),
  ],
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  redirects() {
    return [
      ...removedProducts.map((slug) => ({
        source: `/products/${slug}/`,
        destination: slug === "unmapped-es-camera-models" ? "/products/category/cctv-surveillance/" : "/products/",
        permanent: true,
      })),
      { source: "/products/category/household-electronics/", destination: "/products/", permanent: true },
      // Temporary: an empty category gets its page back as soon as it has a public product.
      ...hiddenCategories.map(({ id }) => ({ source: `/products/category/${id}/`, destination: "/products/", permanent: false })),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
