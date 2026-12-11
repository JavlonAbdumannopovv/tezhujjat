import { test, expect } from "@playwright/test";

test.describe("Step 1: App Shell, Themes & Languages", () => {
  test("loads homepage, switches themes (Light/Dark), and switches all 3 languages", async ({
    page,
  }) => {
    await page.goto("/");

    // Brand is visible
    await expect(page.getByRole("link", { name: /Tez Hujjat/i }).first()).toBeVisible();

    // Switch languages
    await page.getByTestId("lang-uz-Cyrl").click();
    await expect(page.getByText("Тез Ҳужжат").first()).toBeVisible();

    await page.getByTestId("lang-ru").click();
    await expect(page.getByText("Создавайте документы").first()).toBeVisible();

    await page.getByTestId("lang-uz-Latn").click();
    await expect(page.getByText("Hujjatlaringizni").first()).toBeVisible();

    // Toggle theme Light <-> Dark
    const html = page.locator("html");
    const themeToggle = page.getByTestId("theme-toggle");
    const initialDark = await html.evaluate((el) => el.classList.contains("dark"));
    await themeToggle.click();
    await expect(html).toHaveClass(initialDark ? /^(?!.*\bdark\b).*$/ : /\bdark\b/);
    await themeToggle.click();
    await expect(html).toHaveClass(initialDark ? /\bdark\b/ : /^(?!.*\bdark\b).*$/);
  });

  test("mobile menu opens and closes cleanly on mobile viewport", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile-only test");
    await page.goto("/");

    const menuBtn = page.getByTestId("mobile-menu-toggle");
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();
    await expect(page.getByTestId("mobile-menu")).toBeVisible();
    await menuBtn.click();
    await expect(page.getByTestId("mobile-menu")).toBeHidden();
  });
});
