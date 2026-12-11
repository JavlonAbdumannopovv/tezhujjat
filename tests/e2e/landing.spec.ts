import { test, expect } from "@playwright/test";

test.describe("Step 3: Landing Page, Tool Grid, FAQ & Responsiveness", () => {
  test("displays all 4 document tool cards and toggles FAQ accordion", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("tool-card-obyektivka")).toBeVisible();
    await expect(page.getByTestId("tool-card-rezyume")).toBeVisible();
    await expect(page.getByTestId("tool-card-ariza")).toBeVisible();
    await expect(page.getByTestId("tool-card-tarjimai-hol")).toBeVisible();

    // FAQ accordion interaction
    await expect(page.getByTestId("faq-answer-0")).toBeVisible();
    await page.getByTestId("faq-item-1").click();
    await expect(page.getByTestId("faq-answer-1")).toBeVisible();
    await expect(page.getByTestId("faq-answer-0")).toBeHidden();
  });

  test("has no horizontal overflow on mobile or desktop", async ({ page }) => {
    await page.goto("/");
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);
  });
});
