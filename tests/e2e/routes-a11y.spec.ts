import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES = [
  { path: "./", title: /Sri Yantra Meditation/ },
  { path: "sri-yantra-images/", title: /Sri Yantra Images/ },
  { path: "sri-yantra-3d-layers/", title: /Sri Yantra 3D Layers Explorer/ },
  { path: "geometry/", title: /Sacred Geometry of Sri Yantra/ },
  { path: "meditation/", title: /How to Meditate on Sri Yantra/ },
  { path: "mantra-meditation/", title: /Mantra Meditation/ },
  { path: "vastu/", title: /Vastu/ },
  { path: "materials/", title: /Sphatik/ },
  { path: "faq/", title: /FAQ/ },
  { path: "about/", title: /About/ },
];

test.describe("Site-Wide Routes, SEO Metadata, Responsive Viewport & Accessibility", () => {
  for (const route of ROUTES) {
    test(`renders ${route.path} cleanly with single H1, canonical link, and zero overflow`, async ({
      page,
    }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(route.title);

      // Single H1
      await expect(page.locator("h1")).toHaveCount(1);

      // Canonical URL present
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical).toBeTruthy();

      // Desktop horizontal overflow check
      await page.setViewportSize({ width: 1280, height: 800 });
      const desktopOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(desktopOverflow).toBe(false);

      // Mobile horizontal overflow check
      await page.setViewportSize({ width: 390, height: 844 });
      const mobileOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(mobileOverflow).toBe(false);
    });
  }

  test("serves printable Mantra Meditation PDF guide", async ({ page, request }) => {
    await page.goto("mantra-meditation/");
    const pdfHref = await page.locator("a.pdf-dl-btn").getAttribute("href");
    expect(pdfHref).toBeTruthy();

    const resp = await request.get(pdfHref!);
    expect(resp.status()).toBe(200);
    expect(resp.headers()["content-type"]).toContain("application/pdf");
  });

  for (const routePath of ["./", "sri-yantra-images/", "sri-yantra-3d-layers/", "mantra-meditation/"]) {
    test(`passes WCAG AA accessibility audit on ${routePath}`, async ({ page }) => {
      await page.goto(routePath);
      const results = await new AxeBuilder({
        page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]["page"],
      })
        .withTags(["wcag2a", "wcag2aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
});
