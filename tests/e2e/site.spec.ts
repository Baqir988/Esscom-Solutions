import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const widths = [320, 360, 390, 768, 1024, 1280, 1920];
const responsiveRoutes = ["/", "/about/", "/solutions/", "/solutions/queue-management/", "/solutions/cctv-surveillance/", "/solutions/biometric-access-control/", "/products/", "/products/category/queue-management/", "/products/es-900p-weatherproof-camera/", "/solar-load-calculator/", "/projects/", "/clients-partners/", "/contact/", "/privacy/"];

for (const width of widths) {
  test(`all routes fit viewport ${width}px and load without runtime errors`, async ({ context }) => {
    test.setTimeout(180000);
    const errors: string[] = [];
    for (const route of responsiveRoutes) {
      // Isolate each layout observation from canceled prefetch requests during
      // document replacement. Real client navigation is exercised separately.
      const page = await context.newPage();
      await page.setViewportSize({ width, height: 900 });
      page.on("pageerror", (error) => errors.push(`${route}: ${error.message}`));
      page.on("console", (message) => { if (message.type() === "error") errors.push(`${route}: ${message.text()}`); });
      const response = await page.goto(route);
      await page.waitForLoadState("networkidle");
      expect(response?.status(), route).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready);
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), { message: `${route} overflows at ${width}px` }).toBe(true);
      // Images further down load only when they come near the screen, so visit each one first.
      for (const image of await page.locator("img:visible").all()) { await image.scrollIntoViewIfNeeded(); await page.waitForTimeout(50); }
      await page.waitForLoadState("networkidle");
      expect(await page.locator("img").evaluateAll((images) => images.filter((image) => image instanceof HTMLImageElement && image.getClientRects().length > 0 && (!image.complete || image.naturalWidth === 0)).map((image) => image.getAttribute("src"))), route).toEqual([]);
      await page.locator("footer").scrollIntoViewIfNeeded();
      await page.waitForLoadState("networkidle");
      expect(await page.locator("footer").evaluate((element) => element.getBoundingClientRect().right <= window.innerWidth + 1), route).toBe(true);
      page.removeAllListeners("console");
      page.removeAllListeners("pageerror");
      await page.close();
    }
    expect(errors).toEqual([]);
  });
}

for (const width of [390, 1440]) test(`WCAG A/AA scan of every route at ${width}px`, async ({ page }) => {
  test.setTimeout(180000);
  await page.setViewportSize({ width, height: 900 });
  for (const route of responsiveRoutes) {
    await page.goto(route);
    // Let the short page animations finish, so colours are measured at full strength. Looping scenes never finish.
    await page.evaluate(() => Promise.all(document.getAnimations().filter((animation) => animation.effect?.getComputedTiming().iterations !== Infinity).map((animation) => animation.finished.catch(() => {}))));
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(results.violations.map((item) => ({ id: item.id, nodes: item.nodes.map((node) => node.target) })), route).toEqual([]);
  }
});

test("mobile menu contains focus, closes with Escape, restores focus, and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Navigation", exact: true });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Close navigation" })).toBeFocused();
  for (let i = 0; i < 17; i++) {
    await page.keyboard.press("Tab");
    expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await dialog.getByRole("link", { name: "Products", exact: true }).click();
  await expect(page).toHaveURL(/\/products\/$/);
  await expect(dialog).not.toBeVisible();
  await trigger.click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(dialog).not.toBeVisible();
});

test("desktop navigation, dropdown and skip link work with keyboard", async ({ page, browserName }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  // WebKit's platform default skips links with plain Tab; focus the skip link
  // directly there, then verify its keyboard activation and destination.
  if (browserName === "webkit") await page.getByRole("link", { name: "Skip to content" }).focus();
  else await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const trigger = page.getByRole("button", { name: "Solution categories" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  if (browserName === "webkit") await page.locator("#solutions-dropdown a").first().focus();
  else await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/solutions\/[^/]+\/$/);
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  const productTrigger = page.getByRole("button", { name: "Product categories" });
  await productTrigger.focus();
  await page.keyboard.press("Enter");
  await expect(productTrigger).toHaveAttribute("aria-expanded", "true");
  await page.locator("#products-dropdown").getByRole("link", { name: /POS & Retail/ }).click();
  await expect(page).toHaveURL(/\/products\/category\/pos-retail\/$/);
  for (const [name, path] of [["Home", "/"], ["About Us", "/about/"], ["Products", "/products/"], ["Solar Calculator", "/solar-load-calculator/"], ["Contact Us", "/contact/"]]) {
    await page.getByRole("navigation", { name: "Main navigation", exact: true }).getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(path === "/" ? "/$" : `${path}$`));
  }
});

test("catalog search, category chips, sort, counts, reset and shareable address", async ({ page }) => {
  await page.goto("/products/");
  const search = page.getByLabel("Search products", { exact: true });
  const status = page.locator(".results-bar [role=status]");
  const chip = (name: string) => page.getByRole("group", { name: "Filter by category" }).getByRole("button", { name, exact: true });
  await expect(status).toContainText("60 of 60");
  await search.fill("  ES-900P  ");
  await expect(status).toContainText("1 of 60");
  await expect(page.getByRole("heading", { name: "ES-900P Weatherproof Color IR Camera" })).toBeVisible();
  await chip("POS & Retail").click();
  await expect(chip("POS & Retail")).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("heading", { name: "No matching products." })).toBeVisible();
  await page.getByRole("button", { name: "Reset search & filters" }).click();
  await expect(search).toBeFocused();
  await expect(status).toContainText("60 of 60");
  await page.getByRole("button", { name: /Show more products/ }).click();
  await expect(page.locator("#catalog-results h3")).toHaveCount(48);
  await chip("Queue Management").click();
  await page.getByLabel("Sort by").selectOption("name-desc");
  await expect(status).toContainText("4 of 60");
  await expect(page).toHaveURL(/\?category=queue-management&sort=name-desc$/);
  const headings = await page.locator("#catalog-results h3").allTextContents();
  expect(headings).toEqual([...headings].sort((a, b) => b.localeCompare(a)));
  await page.reload();
  await expect(status).toContainText("4 of 60");
  await page.locator("#catalog-results h3 a").first().click();
  await expect(page).toHaveURL(/\/products\/[^/?]+\/$/);
  await page.goBack();
  await expect(status).toContainText("4 of 60");
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Products", exact: true }).click();
  await expect(status).toContainText("60 of 60");
});

test("two cameras can be compared, with differences marked", async ({ page }) => {
  await page.goto("/products/?category=cctv-surveillance");
  await page.getByRole("checkbox", { name: "Compare ES-900P" }).check();
  await expect(page.getByRole("button", { name: "Choose one more" })).toBeDisabled();
  await page.getByRole("checkbox", { name: "Compare ES-600P" }).check();
  await expect(page).toHaveURL(/compare=es-900p-weatherproof-camera,es-600p-weatherproof-camera/);
  await page.getByRole("button", { name: "Compare 2" }).click();
  const dialog = page.getByRole("dialog", { name: "Compare products" });
  await expect(dialog.getByRole("row", { name: /Resolution/ })).toContainText("Different");
  await expect(dialog.getByRole("row", { name: /Infrared LEDs/ })).not.toContainText("Different");
  const results = await new AxeBuilder({ page }).include(".compare-dialog").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(results.violations.map((item) => item.id)).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await page.getByRole("button", { name: /^Remove ES-900P/ }).click();
  await expect(page.getByRole("button", { name: "Choose one more" })).toBeVisible();
});

test("product picture enlarges, zooms and closes with the keyboard", async ({ page }) => {
  await page.goto("/products/es-900p-weatherproof-camera/");
  const enlarge = page.getByRole("button", { name: /^Enlarge picture/ });
  await enlarge.click();
  const dialog = page.getByRole("dialog", { name: /Enlarged picture/ });
  await expect(dialog.locator("img")).toBeVisible();
  await dialog.getByRole("button", { name: "Zoom in" }).click();
  await expect(dialog.getByRole("button", { name: "Zoom out" })).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(enlarge).toBeFocused();
});

test("enquiry form is filled from a product, checks answers and prepares a WhatsApp message", async ({ page }) => {
  await page.addInitScript(() => { window.open = (url) => { (window as unknown as { opened: string }).opened = String(url); return null; }; });
  await page.goto("/products/es-900p-weatherproof-camera/");
  await page.getByRole("link", { name: "Request a quote for this product" }).click();
  await expect(page).toHaveURL(/\/contact\/\?product=/);
  await expect(page.locator("#enquiry-product")).toHaveValue("ES-900P Weatherproof Color IR Camera");
  await page.getByRole("button", { name: "Continue in WhatsApp" }).click();
  const name = page.getByLabel("Your name");
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText("Enter your name so we know who to reply to.")).toBeVisible();
  await name.fill("Test Person");
  await expect(page.getByText("Enter your name so we know who to reply to.")).toHaveCount(0);
  await page.getByLabel("What do you need?").fill("Two cameras for a small shop");
  await page.getByRole("button", { name: "Continue in WhatsApp" }).click();
  await expect(page.getByRole("heading", { name: "Your message is ready in WhatsApp" })).toBeVisible();
  const opened = new URL(await page.evaluate(() => (window as unknown as { opened: string }).opened));
  expect(opened.origin + opened.pathname).toBe("https://wa.me/923218505044");
  expect(opened.searchParams.get("text")).toContain("Product: ES-900P Weatherproof Color IR Camera");
  await page.getByRole("button", { name: "Change my message" }).click();
  await expect(page.getByLabel("Your name")).toHaveValue("Test Person");
});

test("solar calculator updates and sends its list to the enquiry form", async ({ page }) => {
  await page.goto("/solar-load-calculator/");
  const results = page.locator(".solar-figures");
  await expect(results).toContainText("6.2 kWh");
  await page.getByRole("button", { name: "Air conditioner (1.5 ton)" }).click();
  await expect(results).toContainText("15.8 kWh");
  await page.getByLabel("Quantity for Ceiling fan").fill("");
  await expect(results).not.toContainText("NaN");
  await page.getByLabel("Quantity for Ceiling fan").fill("4");
  await page.getByRole("button", { name: "Something else" }).click();
  await page.getByLabel("Name", { exact: true }).fill("Freezer");
  await page.getByRole("link", { name: "Send this list for a quote" }).click();
  await expect(page.getByLabel("What do you need?")).toHaveValue(/Freezer: 1 x 100 W/);
  await expect(page.getByLabel(/What is it about/)).toHaveValue("Solar Products");
});

test("camera plan and step diagram respond to the keyboard", async ({ page }) => {
  await page.goto("/solutions/cctv-surveillance/");
  const gate = page.getByRole("switch", { name: /Gate camera/ });
  await gate.focus();
  await page.keyboard.press("Space");
  await expect(gate).toHaveAttribute("aria-checked", "false");
  await expect(page.locator(".coverage-count")).toContainText("3 of 4");
  await page.getByRole("button", { name: "Warehouse" }).click();
  await expect(page.locator(".coverage-count")).toContainText("5 of 5");
  await page.getByRole("button", { name: "Recorder", exact: true }).focus();
  await expect(page.locator(".step-panel [data-active]")).toContainText("2. Recorder");
});

test("FAQs, contact links, empty collections, redirects and the 404 page", async ({ page }) => {
  for (const route of ["/contact/", "/solutions/queue-management/", "/solutions/cctv-surveillance/"]) {
    await page.goto(route);
    const faq = page.locator("details").first();
    await faq.locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(faq).toHaveAttribute("open", "");
    await page.keyboard.press("Enter");
    await expect(faq).not.toHaveAttribute("open");
  }
  await page.goto("/contact/");
  await expect(page.locator('main a[href^="mailto:solutionsesscom@gmail.com"]').first()).toBeVisible();
  await expect(page.locator('main a[href="tel:+923218505044"]')).toHaveCount(2);
  await expect(page.getByText("0321 8505044").first()).toBeVisible();
  await expect(page.locator('main a[href^="https://www.google.com/maps/search/"]')).toHaveCount(4);
  await page.goto("/projects/");
  await expect(page.getByRole("heading", { name: "Project stories are on the way" })).toBeVisible();
  for (const [from, to] of [["/products/television/", "/products/"], ["/products/unmapped-es-camera-models/", "/products/category/cctv-surveillance/"], ["/products/category/cnc-fabrication/", "/products/"], ["/products/category/household-electronics/", "/products/"]]) {
    expect((await page.goto(from))?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(to);
  }
  for (const path of ["/missing/", "/products/unapproved/", "/projects/unapproved/", "/solutions/unknown/", "/solutions/point-of-sale/"]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "We could not find that page" })).toBeVisible();
  }
});

test("reduced motion and representative review screenshots", async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 768, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/products/", "/contact/"]) {
      await page.goto(route);
      expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
      await page.screenshot({ path: testInfo.outputPath(`${route.replaceAll("/", "") || "home"}-${width}.png`), fullPage: true });
    }
  }
});

test("product photos fit inside their cards without being cut off", async ({ page }) => {
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/products/");
    const cut = await page.locator(".catalog-card-image, .category-tile-visual").evaluateAll((frames) => frames.filter((frame) => {
      const image = frame.querySelector("img");
      if (!image) return false;
      const outer = frame.getBoundingClientRect(), inner = image.getBoundingClientRect();
      return inner.height === 0 || inner.top < outer.top - 1 || inner.bottom > outer.bottom - 8 || inner.left < outer.left - 1 || inner.right > outer.right + 1;
    }).length);
    expect(cut, `${width}px`).toBe(0);
  }
});

const heroRoutes = [...responsiveRoutes, "/products/category/solar-products/", "/missing/"];
test("every page has an illustrated hero, and scenes are hidden from screen readers", async ({ page }) => {
  for (const route of heroRoutes) {
    await page.goto(route);
    const hero = page.locator(":is(.home-hero, .page-hero)");
    await expect(hero, route).toHaveCount(1);
    await expect(hero.locator(".scene, .photo-stage").first(), route).toBeVisible();
    for (const drawing of await hero.locator(".scene svg:not(.lucide)").all()) expect(await drawing.evaluate((element) => Boolean(element.closest("[aria-hidden=true]") || element.querySelector("a"))), route).toBe(true);
  }
});

test("homepage scene keeps counting, wraps from 099 to 001 and can be paused", async ({ page }) => {
  test.setTimeout(90000);
  await page.goto("/");
  const scene = page.locator(".home-hero .scene");
  await expect(scene.locator(".roll-out text").first()).toHaveText("024");
  // Run the same loop 40 times faster, so 80 customers take seconds instead of minutes.
  const seen = await page.evaluate(() => new Promise<string[][]>((done) => {
    const root = document.querySelector(".home-hero .scene")!;
    const texts = [...root.querySelectorAll(".scene-digits text")];
    const values: string[][] = [];
    new MutationObserver(() => { values.push(texts.map((text) => text.textContent ?? "")); if (values.length === 80) done(values); }).observe(root.querySelector(".scene-digits")!, { childList: true, subtree: true, characterData: true });
    for (const animation of document.getAnimations()) if (animation.effect?.getComputedTiming().iterations === Infinity) animation.playbackRate = 40;
  }));
  seen.forEach(([number, counter, next, nextCounter], index) => {
    expect(Number(number)).toBe(((24 + index) % 99) + 1);
    expect(Number(counter)).toBe(((2 + index) % 4) + 1);
    if (seen[index + 1]) expect([next, nextCounter]).toEqual(seen[index + 1].slice(0, 2));
  });
  expect(seen.some(([number], index) => number === "099" && seen[index + 1]?.[0] === "001")).toBe(true);

  const moving = () => scene.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running" && animation.effect?.getComputedTiming().iterations === Infinity).length);
  expect(await moving()).toBeGreaterThan(5);
  await scene.getByRole("button", { name: "Pause animation" }).click();
  expect(await moving()).toBe(0);
  await scene.getByRole("button", { name: "Play animation" }).click();
  expect(await moving()).toBeGreaterThan(5);
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect.poll(moving).toBe(0);
});

test("scenes are still when reduced motion is requested", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of heroRoutes) {
    await page.goto(route);
    expect(await page.evaluate(() => document.getAnimations().filter((animation) => animation.effect?.getComputedTiming().iterations === Infinity).length), route).toBe(0);
    await expect(page.getByRole("button", { name: "Pause animation" })).toHaveCount(0);
  }
});

test("arrow keys open the Products menu and move through it", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Product categories" });
  const links = page.locator("#products-dropdown a");
  await expect(trigger).toBeEnabled();
  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(links.first()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(links.nth(1)).toBeFocused();
  await page.keyboard.press("End");
  await expect(links.last()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(links.first()).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(links.last()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(page.locator("#products-dropdown")).toBeHidden();
});

test("back to top appears on long pages and returns to the start", async ({ page }) => {
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/about/");
    const button = page.getByRole("button", { name: "Back to top" });
    await expect(button).toBeHidden();
    await page.locator("footer").scrollIntoViewIfNeeded();
    await expect(button).toBeVisible();
    await button.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(button).toBeHidden();
    await expect(page.locator("main")).toBeFocused();
  }
});
