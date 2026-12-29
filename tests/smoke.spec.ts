import { test, expect } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("http://localhost:3001");
  await expect(page.locator("h1")).toContainText("Next.js");
});
