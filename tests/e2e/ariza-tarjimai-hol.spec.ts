import { test, expect } from "@playwright/test";

test.describe("Step 5: Smart Autofill, Ariza (5 templates) & Tarjimai hol", () => {
  test("Smart Autofill carries fullName from Obyektivka -> Ariza -> Tarjimai hol and exports PDF/DOCX", async ({
    page,
    isMobile,
  }) => {
    // 1. Enter fullName in Obyektivka
    await page.goto("/obyektivka");
    await page.getByTestId("input-fullname").fill("Karimova Madina Rustamovna");

    // 2. Navigate to Ariza — Smart Autofill must pre-fill fullName
    await page.goto("/ariza");
    await expect(page.getByTestId("ariza-input-fullname")).toHaveValue("Karimova Madina Rustamovna");

    // Switch template to explanatory (Tushuntirish xati)
    await page.getByTestId("ariza-type-explanatory").click();
    if (isMobile) {
      await page.getByTestId("mobile-tab-preview").click();
    }
    await expect(page.getByTestId("ariza-page")).toContainText("TUSHUNTIRISH XATI");
    await expect(page.getByTestId("ariza-page")).toContainText("Karimova Madina Rustamovna");

    // Download Ariza PDF & DOCX
    const docxBtn = isMobile
      ? page.getByTestId("mobile-btn-download-docx")
      : page.getByTestId("btn-download-docx");
    const pdfBtn = isMobile
      ? page.getByTestId("mobile-btn-download-pdf")
      : page.getByTestId("btn-download-pdf");

    const [arizaDocx] = await Promise.all([page.waitForEvent("download"), docxBtn.click()]);
    expect(arizaDocx.suggestedFilename()).toMatch(/Ariza_.*\.docx$/);
    const [arizaPdf] = await Promise.all([page.waitForEvent("download"), pdfBtn.click()]);
    expect(arizaPdf.suggestedFilename()).toMatch(/Ariza_.*\.pdf$/);

    // 3. Navigate to Tarjimai hol — Smart Autofill still present!
    await page.goto("/tarjimai-hol");
    await expect(page.getByTestId("tarjimai-input-fullname")).toHaveValue(
      "Karimova Madina Rustamovna"
    );

    await page.getByTestId("btn-fill-sample").click();
    if (isMobile) {
      await page.getByTestId("mobile-tab-preview").click();
    }
    await expect(page.getByTestId("tarjimai-hol-page")).toContainText("TARJIMAI HOL");

    const [thDocx] = await Promise.all([page.waitForEvent("download"), docxBtn.click()]);
    expect(thDocx.suggestedFilename()).toMatch(/Tarjimai_hol_.*\.docx$/);
    const [thPdf] = await Promise.all([page.waitForEvent("download"), pdfBtn.click()]);
    expect(thPdf.suggestedFilename()).toMatch(/Tarjimai_hol_.*\.pdf$/);
  });
});
