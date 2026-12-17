import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import nextConfig from "../next.config";
import { catalogQuery, catalogStateFromQuery, compareRows, specNumber, toggleCompare } from "../src/lib/catalog";
import { coneOf, layouts } from "../src/lib/camera-plan";
import { emptyEnquiry, enquiryFromParams, enquiryText, validateEnquiry } from "../src/lib/enquiry";
import { estimateSolar, itemDailyKwh, loadListMessage, type LoadItem } from "../src/lib/solar";
import { firstCounter, firstNumber, formatCounter, formatNumber, nextCounter, nextNumber } from "../src/lib/queue-number";
import { publicContentPaths } from "../src/lib/routes";
import { navigation } from "../src/data/navigation";
import { catalogItems, publicCategories, publishedProducts } from "../src/data/products";
import { solutionDiagrams } from "../src/data/diagrams";
import { publishedSolutions } from "../src/data/solutions";
import { capabilities, processSteps, publicProcessSteps } from "../src/data/company";

const load = (values: Partial<LoadItem>): LoadItem => ({ id: "a", name: "Test", watts: 1000, quantity: 1, hours: 4, ...values });

test("solar estimate follows the published assumptions", () => {
  const result = estimateSolar([load({}), load({ id: "b", watts: 100, quantity: 10, hours: 6 })]);
  assert.equal(result.dailyKwh, 10);
  assert.equal(result.peakKw, 2);
  assert.equal(result.inverterKw, 2.5);
  // 10 kWh / (hours × 0.75) / 0.55 kW, rounded up.
  assert.equal(result.panelsMin, 5);
  assert.equal(result.panelsMax, 7);
});
test("solar estimate stays sensible with empty, negative or unfinished input", () => {
  assert.deepEqual(estimateSolar([]), { dailyKwh: 0, peakKw: 0, inverterKw: 0, panelsMin: 0, panelsMax: 0 });
  assert.equal(itemDailyKwh(load({ watts: -5 })), 0);
  assert.equal(itemDailyKwh(load({ hours: Number.NaN })), 0);
  assert.equal(itemDailyKwh(load({ hours: 99 })), 24);
  assert(loadListMessage([load({ name: "" })]).includes("- Appliance: 1 x 1,000 W, 4 h/day"));
});

test("enquiry form requires a name and message, and checks the phone only when given", () => {
  assert.deepEqual(Object.keys(validateEnquiry(emptyEnquiry)), ["name", "message"]);
  const valid = { ...emptyEnquiry, name: "Test Person", message: "Four cameras for a shop" };
  assert.deepEqual(validateEnquiry(valid), {});
  assert(validateEnquiry({ ...valid, phone: "12ab" }).phone);
  assert.deepEqual(validateEnquiry({ ...valid, phone: "+92 300 1234567" }), {});
  const text = enquiryText({ ...valid, product: "A&B" });
  assert(text.includes("Product: A&B"));
  assert(!text.includes("City:"));
});
test("enquiry links are capped and only fill known fields", () => {
  const values = enquiryFromParams(new URLSearchParams({ product: "x".repeat(500), name: "Injected", topic: "Solar" }));
  assert.equal(values.product.length, 120);
  assert.equal(values.name, "");
  assert.equal(values.topic, "Solar");
});

test("catalog filters survive a round trip through the page address", () => {
  const state = { search: "camera", category: "cctv-surveillance", sort: "name-desc" as const, compare: ["es-900p-weatherproof-camera", "es-600p-weatherproof-camera"] };
  assert.deepEqual(catalogStateFromQuery(catalogQuery(state), catalogItems), state);
  assert.deepEqual(catalogStateFromQuery("category=nope&sort=nope&compare=nope", catalogItems), { search: "", category: "all", sort: "name-asc", compare: [] });
  assert.equal(catalogQuery({ search: " ", category: "all", sort: "name-asc", compare: [] }), "");
});
test("comparison holds up to three products from one category", () => {
  const cameras = catalogItems.filter((item) => item.categoryId === "cctv-surveillance" && item.specs?.length);
  const terminal = catalogItems.find((item) => item.categoryId === "biometric-access-control" && item.specs?.length)!;
  assert(cameras.length > 3);
  let selected: string[] = [];
  for (const camera of cameras.slice(0, 4)) selected = toggleCompare(selected, camera, catalogItems);
  assert.equal(selected.length, 3);
  assert.deepEqual(toggleCompare(selected, terminal, catalogItems), [terminal.id]);
  assert.equal(toggleCompare(selected, cameras[0], catalogItems).length, 2);
  const mixed = catalogStateFromQuery(`compare=${cameras[0].id},${terminal.id}`, catalogItems);
  assert.deepEqual(mixed.compare, [cameras[0].id]);
});
test("comparison marks differences and only draws bars for single numbers", () => {
  assert.equal(specNumber("Resolution", "600 TVL"), 600);
  assert.equal(specNumber("Log capacity", "100,000"), 100000);
  assert.equal(specNumber("Infrared range", "20–30 m"), undefined);
  assert.equal(specNumber("Processor", "1.8 GHz"), undefined);
  const [a, b] = ["es-900p-weatherproof-camera", "es-600p-weatherproof-camera"].map((id) => catalogItems.find((item) => item.id === id)!);
  const rows = compareRows([a, b]);
  const resolution = rows.find((row) => row.label === "Resolution")!;
  assert(resolution.differs);
  assert.deepEqual(resolution.bars, [100, 80]);
  assert.equal(rows.find((row) => row.label === "Infrared LEDs")!.differs, false);
});

test("every published product has its own wording", () => {
  for (const field of ["description", "overview"] as const)
    assert.equal(new Set(publishedProducts.map((product) => product[field])).size, publishedProducts.length, field);
  for (const product of publishedProducts) {
    assert(product.description.length <= 160, `${product.slug} summary is ${product.description.length} characters`);
    assert(product.benefits.length > 0, product.slug);
    assert(product.audience, product.slug);
  }
});
test("removed pages redirect and never appear in the sitemap", async () => {
  const redirects = await nextConfig.redirects!();
  for (const path of ["/products/television/", "/products/unmapped-es-camera-models/", "/products/category/household-electronics/", "/products/category/cnc-fabrication/"]) {
    const redirect = redirects.find((item) => item.source === path);
    assert(redirect, path);
    assert(publicContentPaths.includes(redirect.destination), redirect.destination);
    assert(!publicContentPaths.includes(path), path);
  }
});
test("menu, capability cards and diagrams only point to public pages", () => {
  for (const { href } of [...navigation, ...capabilities]) assert(publicContentPaths.includes(href), href);
  for (const solution of publishedSolutions) assert(solutionDiagrams[solution.slug], solution.slug);
  assert(publicCategories.every((category) => publishedProducts.some((product) => product.categoryId === category.id)));
  assert.deepEqual(publicProcessSteps, processSteps.filter((step) => step.confirmed));
});
test("camera plans place each camera inside its own area", () => {
  for (const layout of layouts) for (const camera of layout.cameras) {
    const room = layout.rooms.find((item) => item.name === camera.room);
    assert(room, `${layout.id} ${camera.name}`);
    assert(camera.x > room.x && camera.x < room.x + room.width && camera.y > room.y && camera.y < room.y + room.height, camera.name);
    assert.match(coneOf(camera), /^M[\d.]+ [\d.]+L[-\d. ]+A/);
  }
});

test("old wording stays out of the source and documents", () => {
  const banned = /Sirinagar|Technoworld|not a real|do not confirm|not evidence|profile reference only/i;
  const files = (directory: string): string[] => readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(directory, entry.name)) : /\.(tsx?|css|md)$/.test(entry.name) ? [join(directory, entry.name)] : []);
  for (const file of [...files("src"), "README.md"]) {
    const text = readFileSync(file, "utf8");
    assert.doesNotMatch(text, banned, file);
    // The Facebook address is the only place the old spelling is allowed, because it is a real link.
    assert(!text.replaceAll("facebook.com/ESSComEngineering", "").includes("ESSCom"), file);
  }
});
test("queue numbers run from 001 to 099 and start again", () => {
  assert.equal(formatNumber(firstNumber), "024");
  assert.equal(formatNumber(nextNumber(98)), "099");
  assert.equal(formatNumber(nextNumber(99)), "001");
  assert.equal(formatCounter(nextCounter(firstCounter)), "03");
  assert.equal(formatCounter(nextCounter(4)), "01");
  let value = firstNumber;
  for (let step = 0; step < 1000; step++) {
    value = nextNumber(value);
    assert.match(formatNumber(value), /^0\d\d$/);
  }
});
test("every menu entry has a short description", () => {
  for (const item of [...publicCategories, ...publishedSolutions]) {
    assert.ok(item.menuText, item.shortTitle);
    assert.ok(item.menuText.length <= 45, item.menuText);
  }
});
