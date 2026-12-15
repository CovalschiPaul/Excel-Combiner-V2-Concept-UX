"use strict";
const { test, expect } = require("@playwright/test");

const xlsxFile = {
  name: "sample.xlsx",
  mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  buffer: Buffer.from("fixture"),
  lastModified: 1700000000000
};

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("renders the template-driven workflow and local-processing notice", async ({ page }) => {
  await expect(page).toHaveTitle(/Excel Combiner/);
  await expect(page.getByRole("heading", { name: "Source workbooks" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Template and output" })).toBeVisible();
  await expect(page.locator(".privacy")).toContainText("not uploaded to a server");
});

test("rejects unsupported source files without adding them", async ({ page }) => {
  await page.locator("#sourcePicker").setInputFiles({
    name: "data.csv",
    mimeType: "text/csv",
    buffer: Buffer.from("sku,title\n1,Example")
  });
  await expect(page.locator("#status")).toContainText("Only .xlsx files are supported");
  await expect(page.locator("#fileCount")).toHaveText("0 selected");
});

test("requires a template and at least one source before processing", async ({ page }) => {
  await page.locator("#templatePicker").setInputFiles(xlsxFile);
  await expect(page.locator("#templateCopy")).toContainText("sample.xlsx");
  await page.locator("#mergeButton").click();
  await expect(page.locator("#status")).toContainText("Choose at least one source workbook");
});

test("prevents selecting the same workbook as both template and source", async ({ page }) => {
  await page.evaluate(() => {
    const shared = new File(["same workbook"], "same.xlsx", {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      lastModified: 1700000000000
    });
    const templateTransfer = new DataTransfer();
    const sourceTransfer = new DataTransfer();
    templateTransfer.items.add(shared);
    sourceTransfer.items.add(shared);
    const template = document.querySelector("#templatePicker");
    const source = document.querySelector("#sourcePicker");
    template.files = templateTransfer.files;
    source.files = sourceTransfer.files;
    source.dispatchEvent(new Event("change", { bubbles: true }));
    template.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await expect(page.locator("#fileCount")).toHaveText("1 selected");
  await page.locator("#mergeButton").click();
  await expect(page.locator("#status")).toContainText("template is also selected as a source");
});

test("reset clears source files, template and output filename", async ({ page }) => {
  await page.locator("#templatePicker").setInputFiles(xlsxFile);
  await page.locator("#sourcePicker").setInputFiles(xlsxFile);
  await page.locator("#outputName").fill("Export-final.xlsx");
  await page.locator("#resetButton").click();
  await expect(page.locator("#fileCount")).toHaveText("0 selected");
  await expect(page.locator("#templateCopy")).toContainText("No template selected");
  await expect(page.locator("#outputName")).toHaveValue("Combined.xlsx");
  await expect(page.locator("#status")).not.toHaveClass(/show/);
});

test("reports a useful error when the SheetJS CDN is unavailable", async ({ page }) => {
  await page.route("https://cdn.sheetjs.com/**", route => route.abort());
  await page.reload();
  await page.locator("#templatePicker").setInputFiles(xlsxFile);
  await page.locator("#sourcePicker").setInputFiles({
    ...xlsxFile,
    name: "source.xlsx",
    lastModified: 1700000000001
  });
  await page.locator("#mergeButton").click();
  await expect(page.locator("#status")).toContainText("XLSX library could not be loaded");
});
