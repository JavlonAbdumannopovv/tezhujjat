import { test, expect } from "@playwright/test";

test.describe("Default Mock Data Preview on All 4 Document Types", () => {
  test("every document page immediately renders rich mock sample data on first visit", async ({
    page,
    isMobile,
  }) => {
    const routes = [
      { path: "/obyektivka", testId: "obyektivka-page-1", expectedText: "Abdullayev Sardor Baxtiyorovich" },
      { path: "/rezyume", testId: "resume-page", expectedText: "Senior Frontend / Full-Stack Dasturchi" },
      { path: "/ariza", testId: "ariza-page", expectedText: "Digital Solutions" },
      { path: "/tarjimai-hol", testId: "tarjimai-hol-page", expectedText: "TARJIMAI HOL" },
    ];

    for (const r of routes) {
      await page.goto(r.path);
      if (isMobile) {
        await page.getByTestId("mobile-tab-preview").click();
      }
      await expect(page.getByTestId(r.testId)).toContainText(r.expectedText);
    }
  });
});
