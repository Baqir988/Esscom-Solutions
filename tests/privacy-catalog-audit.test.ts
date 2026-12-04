import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import PrivacyPolicyPage from "../src/app/privacy/page";
import { products, publishedProducts, productImageExclusion } from "../src/data/products";
import { productCategories } from "../src/data/product-categories";

test("public product cards and detail routes only include relevant, usable image records", () => {
  assert.equal(products.length, 113);
  assert.equal(publishedProducts.length, 63);
  assert.equal(productCategories.length, 13);
  for (const product of publishedProducts) {
    const image = product.images[0];
    assert.ok(image?.approved, `${product.name} has an approved image`);
    assert.ok(!productImageExclusion(product), `${product.name} passes image review`);
    assert.ok(existsSync(resolve("public", image.src.slice(1))), `${image.src} exists`);
  }
  assert.equal(products.filter(product => productImageExclusion(product)).length, 50);
  assert.ok(products.filter(product => productImageExclusion(product)).every(product => !product.published));
  assert.ok(productCategories.every(category => publishedProducts.some(product => product.categoryId === category.id) || category.id === "cnc-fabrication"));
});

test("privacy route contains the complete implementation-specific policy and verified contact links", () => {
  const html = renderToStaticMarkup(createElement(PrivacyPolicyPage)).replaceAll("&#x27;", "'").replaceAll("&#39;", "'");
  for (const heading of [
    "Introduction", "Information We Collect", "Personal Information Provided by Users",
    "Automatically Collected Information", "How We Use Information", "Cookies and Similar Technologies",
    "Data Sharing and Third-Party Services", "Data Security", "Data Retention", "External Website Links",
    "Your Choices and Requests", "Children's Privacy", "Updates to This Privacy Policy", "Contact Information",
  ]) assert.ok(html.includes(heading), `privacy section ${heading} exists`);
  assert.match(html, /href="tel:\+923218505044"/);
  assert.match(html, /href="mailto:Technoworld\.int@gmail\.com\?/);
  assert.match(html, /Last updated: December 4, 2026/);
  const route = readFileSync(resolve("src/app/privacy/page.tsx"), "utf8");
  assert.ok(!route.includes("awaiting review"));
});
