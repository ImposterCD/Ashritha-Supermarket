import { expect, test } from "@playwright/test";

const ROUTES = [
  "/",
  "/departments/",
  "/experience/",
  "/stores/",
  "/about/",
  "/contact/",
  "/privacy/",
] as const;

const VIEWPORTS = [
  { name: "mobile-small", width: 360, height: 800 },
  { name: "mobile-standard", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
] as const;

test.describe("Ashritha Supermarket brand website", () => {
  test("all routes load on direct entry, survive reload, and have one h1 and metadata", async ({
    page,
  }) => {
    for (const route of ROUTES) {
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), `status for ${route}`).toBe(200);

      await expect(page).toHaveTitle(/Ashritha Supermarket/i);
      const description = page.locator('meta[name="description"]');
      await expect(description).toHaveCount(1);

      const h1Count = await page.locator("h1").count();
      expect(h1Count, `h1 count on ${route}`).toBe(1);

      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(page.locator("h1")).toHaveCount(1);
    }
  });

  test("custom 404 page renders for unknown routes", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist/");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: /Page not found/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Back to Home/i })).toBeVisible();
  });

  test("primary, mobile, and footer navigation work cleanly", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const primaryLinks = ["Home", "Departments", "Experience", "Stores", "About", "Contact"];
    const primaryNav = page.getByRole("navigation", { name: "Primary" });
    for (const label of primaryLinks) {
      await expect(primaryNav.getByRole("link", { name: label })).toBeVisible();
    }

    const footerLinks = ["About", "Departments", "Experience", "Stores", "Contact", "Privacy"];
    const footerNav = page.getByRole("navigation", { name: "Footer" });
    for (const label of footerLinks) {
      await expect(footerNav.getByRole("link", { name: label })).toBeVisible();
    }

    // Mobile accessible menu open / close with button and Escape key
    await page.setViewportSize({ width: 390, height: 844 });
    const toggle = page.getByRole("button", { name: /Open navigation menu/i });
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
  });

  test("store directory supports search, area filter, empty state, and reset", async ({
    page,
  }) => {
    await page.goto("/stores/");

    const search = page.getByLabel("Search by store name or area");
    await expect(page.getByRole("heading", { name: "Demo Market A" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Demo Market B" })).toBeVisible();

    await search.fill("Demo Market A");
    await expect(page.getByRole("heading", { name: "Demo Market A" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Demo Market B" })).toBeHidden();

    await search.fill("NoSuchStoreXYZ");
    await expect(page.getByText(/No sample stores matched your search/i)).toBeVisible();

    await page.getByRole("button", { name: "Show all sample stores" }).click();
    await expect(page.getByRole("heading", { name: "Demo Market A" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Demo Market B" })).toBeVisible();

    await page.getByRole("button", { name: "South Area (Sample)" }).click();
    await expect(page.getByRole("heading", { name: "Demo Market B" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Demo Market A" })).toBeHidden();
  });

  test("no horizontal overflow across required viewports", async ({ page }) => {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of ROUTES) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        const { scrollWidth, innerWidth } = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(scrollWidth, `overflow on ${route} at ${vp.name}`).toBeLessThanOrEqual(innerWidth);
      }
    }
  });

  test("all images load cleanly after scrolling", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    for (const route of ["/", "/departments/", "/experience/", "/stores/", "/about/"]) {
      await page.goto(route, { waitUntil: "networkidle" });
      await page.evaluate(async () => {
        for (let y = 0; y <= document.body.scrollHeight; y += 500) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 80));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(300);

      const badImages = await page.evaluate(() =>
        Array.from(document.querySelectorAll("img"))
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"))
      );
      expect(badImages, `broken images on ${route}`).toEqual([]);
    }
  });
});
