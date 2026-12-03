import { test, expect } from "@playwright/test";

test.describe("Custom Sri Yantra Posters & Studio (/sri-yantra-images/)", () => {
  test("displays all 5 custom posters with valid loaded images and downloadable PNG/SVG links", async ({
    page,
    request,
  }) => {
    await page.goto("sri-yantra-images/");
    await expect(page).toHaveTitle(/Sri Yantra Images/);

    const cards = page.locator(".poster-card");
    await expect(cards).toHaveCount(5);

    const imgs = page.locator(".poster-card img");
    const imgCount = await imgs.count();
    for (let i = 0; i < imgCount; i++) {
      const img = imgs.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect(img).toBeVisible();
      const loaded = await img.evaluate(
        (el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0
      );
      expect(loaded).toBe(true);
    }

    // Verify PNG & SVG links respond cleanly with 200
    const dlLinks = page.locator(".poster-actions a[download]");
    const linkCount = await dlLinks.count();
    expect(linkCount).toBe(10);

    for (let i = 0; i < linkCount; i++) {
      const href = await dlLinks.nth(i).getAttribute("href");
      expect(href).toBeTruthy();
      const resp = await request.get(href!);
      expect(resp.status()).toBe(200);
    }
  });

  test("custom poster studio updates canvas preview live for theme, dimensions, and line solidness", async ({
    page,
  }) => {
    await page.goto("sri-yantra-images/");

    const studioCanvas = page.locator("#studio-canvas");
    await studioCanvas.scrollIntoViewIfNeeded();
    await expect(studioCanvas).toBeVisible();

    const beforeBytes = await studioCanvas.screenshot();

    await page.locator("#studio-theme").selectOption("tattoo-stencil");
    await page.locator("#studio-size").selectOption("3840x2160");
    const slider = page.locator("#studio-solidness");
    await slider.fill("95");
    await slider.dispatchEvent("input");

    await expect(page.locator("#studio-solidness-val")).toHaveText("95%");

    // Canvas dimensions reflect 16:9 ratio after selecting 3840x2160
    const dims = await studioCanvas.evaluate((el) => {
      const c = el as HTMLCanvasElement;
      return { w: c.width, h: c.height };
    });
    expect(dims.w).toBeGreaterThan(dims.h);

    const afterBytes = await studioCanvas.screenshot();
    expect(afterBytes.equals(beforeBytes)).toBe(false);
  });
});
