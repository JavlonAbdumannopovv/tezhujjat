import { test, expect } from "@playwright/test";

test.describe("Step 6: Resume (CV) Builder, 3 Templates, Dark Mode A4 Isolation & Exports", () => {
  test("switches templates & accent color, toggles section, keeps A4 white in Dark Mode, exports PDF & DOCX", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/rezyume");

    await page.getByTestId("btn-fill-sample").click();
    await expect(page.getByTestId("cv-input-fullname")).toHaveValue("Abdullayev Sardor Baxtiyorovich");

    // Switch template to classic and pick emerald color
    await page.getByTestId("cv-template-classic").click();
    await page.getByTestId("cv-color-emerald").click();

    // Hide summary section
    await page.getByTestId("cv-toggle-summary").uncheck();

    // Switch to Dark Mode
    const html = page.locator("html");
    const isDark = await html.evaluate((el) => el.classList.contains("dark"));
    if (!isDark) {
      await page.getByTestId("theme-toggle").click();
    }

    if (isMobile) {
      await page.getByTestId("mobile-tab-preview").click();
    }

    const resumePage = page.getByTestId("resume-page");
    await expect(resumePage).toHaveAttribute("data-template", "classic");
    await expect(page.getByTestId("cv-section-summary")).toHaveCount(0);

    // Verify A4 paper stays crisp white even in Dark Mode
    const bgColor = await resumePage.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(bgColor).toBe("rgb(255, 255, 255)");

    // Download DOCX & PDF
    const docxBtn = isMobile
      ? page.getByTestId("mobile-btn-download-docx")
      : page.getByTestId("btn-download-docx");
    const pdfBtn = isMobile
      ? page.getByTestId("mobile-btn-download-pdf")
      : page.getByTestId("btn-download-pdf");

    const [cvDocx] = await Promise.all([page.waitForEvent("download"), docxBtn.click()]);
    expect(cvDocx.suggestedFilename()).toMatch(/Rezyume_.*\.docx$/);
    const [cvPdf] = await Promise.all([page.waitForEvent("download"), pdfBtn.click()]);
    expect(cvPdf.suggestedFilename()).toMatch(/Rezyume_.*\.pdf$/);
  });
});
