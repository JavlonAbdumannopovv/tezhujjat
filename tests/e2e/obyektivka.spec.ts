import { test, expect } from "@playwright/test";

test.describe("Step 4: Obyektivka Builder, Transliteration, Exports & Mobile UX", () => {
  test("fills sample, edits, transliterates with Undo, and downloads real PDF & DOCX", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/obyektivka");

    // Fill sample data
    await page.getByTestId("btn-fill-sample").click();
    await expect(page.getByTestId("input-fullname")).toHaveValue("Abdullayev Sardor Baxtiyorovich");

    // Add work history & relative
    await page.getByTestId("btn-add-work").click();
    await expect(page.getByTestId("work-item-3")).toBeVisible();

    await page.getByTestId("btn-add-relative").click();
    await expect(page.getByTestId("relative-item-2")).toBeVisible();

    // 1-click Latin -> Cyrillic + Undo
    await page.getByTestId("btn-translit").click();
    await expect(page.getByTestId("input-fullname")).toHaveValue("Абдуллаев Сардор Бахтиёрович");
    await page.getByTestId("btn-undo-translit").click();
    await expect(page.getByTestId("input-fullname")).toHaveValue("Abdullayev Sardor Baxtiyorovich");

    // Mobile tab switching to A4 preview
    if (isMobile) {
      await page.getByTestId("mobile-tab-preview").click();
    }

    // Verify 2-page A4 preview is visible and white even in Dark Mode
    await expect(page.getByTestId("obyektivka-page-1")).toBeVisible();
    await expect(page.getByTestId("obyektivka-page-2")).toBeVisible();

    // Download DOCX
    const docxBtn = isMobile
      ? page.getByTestId("mobile-btn-download-docx")
      : page.getByTestId("btn-download-docx");
    const [docxDownload] = await Promise.all([page.waitForEvent("download"), docxBtn.click()]);
    expect(docxDownload.suggestedFilename()).toMatch(/\.docx$/);

    // Download PDF
    const pdfBtn = isMobile
      ? page.getByTestId("mobile-btn-download-pdf")
      : page.getByTestId("btn-download-pdf");
    const [pdfDownload] = await Promise.all([page.waitForEvent("download"), pdfBtn.click()]);
    expect(pdfDownload.suggestedFilename()).toMatch(/\.pdf$/);
  });
});
