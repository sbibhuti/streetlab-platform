import { test, expect } from "@playwright/test";

test.describe("StreetLab Visual Regression", () => {
  test("desktop showcase appearance", async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name !== "chromium",
      "Desktop screenshot runs only on Chromium.",
    );

    await page.setViewportSize({
      width: 1440,
      height: 1000,
    });

    await page.goto("/", { waitUntil: "networkidle" });

    await page.evaluate(async () => {
      await document.fonts.ready;

      await Promise.all(
        Array.from(document.images, (image) =>
          image.decode().catch(() => undefined),
        ),
      );
    });

    // Allow layout and asynchronous content to settle.
    await page.waitForTimeout(500);

    await expect(page).toHaveScreenshot("streetlab-desktop.png", {
      fullPage: true,
      animations: "disabled",
      caret: "hide",
      timeout: 15000,
    });
  });

  test("mobile showcase appearance", async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name !== "mobile-chrome",
      "Mobile screenshot runs only on mobile Chrome.",
    );

    await page.goto("/", { waitUntil: "networkidle" });

    await page.evaluate(async () => {
      await document.fonts.ready;

      await Promise.all(
        Array.from(document.images, (image) =>
          image.decode().catch(() => undefined),
        ),
      );
    });

    await page.waitForTimeout(500);

    await expect(page).toHaveScreenshot("streetlab-mobile.png", {
      fullPage: true,
      animations: "disabled",
      caret: "hide",
      timeout: 15000,
    });
  });
});
