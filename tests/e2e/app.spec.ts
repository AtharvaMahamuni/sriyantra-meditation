import { test, expect } from "@playwright/test";

test.describe("Minimal Meditation Sanctuary UI", () => {
  test("renders fullscreen yantra canvas with clutter-free minimal controls", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("./");
    await expect(page).toHaveTitle(/Sri Yantra Meditation/);

    const canvas = page.locator("#sri-yantra-canvas");
    await expect(canvas).toBeVisible();
    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThan(300);
    expect(box!.height).toBeGreaterThan(300);

    // Ensure removed HUD cards & bloated dropdowns stay absent
    await expect(page.locator("#lateral-sound-hud")).toHaveCount(0);
    await expect(page.locator("#lateral-mantra-hud")).toHaveCount(0);
    await expect(page.locator("#select-mantra")).toHaveCount(0);
    await expect(page.locator("#select-palette")).toHaveCount(0);
    await expect(page.locator("#select-speed")).toHaveCount(0);

    // Ensure heavy 3D Teardown is NOT embedded on the homepage
    await expect(page.locator("#teardown-canvas")).toHaveCount(0);
    await expect(page.locator('#layers-explorer a[href*="sri-yantra-3d-layers"]')).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("controls sound mode, background space, line solidness slider, and rotation toggle", async ({ page }) => {
    await page.goto("./");

    // 1. Line Solidness slider updates readout cleanly
    const slider = page.locator("#line-solidness-slider");
    const readout = page.locator("#line-solidness-val");
    await expect(readout).toHaveText("40%");

    await slider.fill("88");
    await slider.dispatchEvent("input");
    await expect(readout).toHaveText("88%");

    // 2. Sound mode contains strictly Om & ambient options
    const soundSelect = page.locator("#select-sound");
    const optionValues = await soundSelect.locator("option").evaluateAll((opts) =>
      opts.map((o) => (o as HTMLOptionElement).value)
    );
    expect(optionValues).toEqual(["om-136", "om-tanpura", "singing-bowl", "mute"]);

    await soundSelect.selectOption("om-tanpura");
    await expect(soundSelect).toHaveValue("om-tanpura");

    // 3. Space / Atmosphere selector switches cleanly
    const sceneSelect = page.locator("#select-scene");
    await sceneSelect.selectOption("zen-void");
    await expect(sceneSelect).toHaveValue("zen-void");
    await sceneSelect.selectOption("divine-light");
    await expect(sceneSelect).toHaveValue("divine-light");

    // 4. Rotation vs Still Trataka toggle updates aria-pressed and label
    const motionBtn = page.locator("#toggle-motion-btn");
    const motionLabel = page.locator("#motion-btn-label");
    await expect(motionBtn).toHaveAttribute("aria-pressed", "true");
    await expect(motionLabel).toHaveText("Rotate");

    await motionBtn.click();
    await expect(motionBtn).toHaveAttribute("aria-pressed", "false");
    await expect(motionLabel).toHaveText("Still");
  });

  test("dock stays scoped to meditation hero and does not overlap posters section when scrolled", async ({ page }) => {
    await page.goto("./");

    const postersSection = page.locator("#posters");
    await postersSection.scrollIntoViewIfNeeded();

    const dockBox = await page.locator("#zen-dock-container").boundingBox();
    const postersBox = await postersSection.boundingBox();
    expect(postersBox).not.toBeNull();

    // Since dock uses position: absolute inside 100vh hero, it scrolls above viewport when viewing #posters
    if (dockBox) {
      expect(dockBox.y + dockBox.height).toBeLessThanOrEqual(postersBox!.y + 2);
    }
  });
});
