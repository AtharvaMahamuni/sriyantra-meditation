import { test, expect } from "@playwright/test";

test.describe("On-Demand 3D Layers Explorer (/sri-yantra-3d-layers/)", () => {
  test("boots behind Click-to-Launch facade and updates camera, zoom, layers, and telemetry", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("sri-yantra-3d-layers/");
    await expect(page).toHaveTitle(/Sri Yantra 3D Layers Explorer/);

    // Facade is initially active; drag hint hidden until launched
    const facade = page.locator("#sim-facade");
    await expect(facade).toBeVisible();
    await expect(page.locator("#drag-hint")).toBeHidden();

    // Click launch CTA
    await page.locator("#launch-3d-btn").click();
    await expect(facade).toHaveCount(0);
    await expect(page.locator("#drag-hint")).toBeVisible();

    // Select Layer 4 (14 Triangles)
    const layer4Btn = page.locator('.layer-tab-btn[data-layer="4"]');
    await layer4Btn.click();
    await expect(layer4Btn).toHaveClass(/active/);
    await expect(page.locator("#tel-index")).toHaveText("AVARANA 04 / 09");
    await expect(page.locator("#tel-title")).toContainText("Sarva Saubhagyadayaka");

    // Camera views: Top View, Top-Side, Bottom-Side, Elevation
    await page.locator('.cam-btn[data-cam="top-plan"]').click();
    await expect(page.locator("#view-mode-tag")).toHaveText("Top View (Overhead Plan)");

    await page.locator('.cam-btn[data-cam="top-side"]').click();
    await expect(page.locator("#view-mode-tag")).toHaveText("3D Top-Side View (North)");

    await page.locator('.cam-btn[data-cam="bottom-side"]').click();
    await expect(page.locator("#view-mode-tag")).toHaveText("3D Bottom-Side View (South)");

    // Explode to 100% Full Meru and verify elevation gauge updates
    await page.locator('.quick-btn[data-val="100"]').click();
    await expect(page.locator("#explode-percent-text")).toHaveText("100%");
    await expect(page.locator("#elevation-gauge")).toContainText("320.0 mm");

    // Start & Stop Auto Tour
    await page.locator("#start-tour-btn").click();
    await expect(page.locator("#tour-status")).toBeVisible();
    await page.locator("#stop-tour-btn").click();
    await expect(page.locator("#tour-status")).toBeHidden();

    expect(errors).toEqual([]);
  });
});
