import { test, expect } from "@playwright/test";

test.describe("Step 7: JSON Backup, Clear All & Restore E2E", () => {
  test("exports JSON backup, clears all data, and restores data cleanly", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "JSON backup buttons are shown on tablet/desktop toolbar");

    await page.goto("/obyektivka");
    await page.getByTestId("btn-fill-sample").click();
    await expect(page.getByTestId("input-fullname")).toHaveValue("Abdullayev Sardor Baxtiyorovich");

    // 1. Export JSON backup
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByTestId("btn-json-backup").click(),
    ]);
    const backupPath = await download.path();
    expect(backupPath).toBeTruthy();

    // 2. Clear All (accept confirm dialog)
    page.once("dialog", (dialog) => dialog.accept());
    await page.getByTestId("btn-clear-all").click();
    await expect(page.getByTestId("input-fullname")).toHaveValue("");

    // 3. Restore JSON backup
    await page.getByTestId("input-json-restore").setInputFiles(backupPath!);
    await expect(page.getByTestId("input-fullname")).toHaveValue("Abdullayev Sardor Baxtiyorovich");
    await expect(page.getByTestId("editor-toast")).toBeVisible();
  });
});
