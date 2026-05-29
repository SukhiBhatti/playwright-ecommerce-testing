const { test, expect } = require("@playwright/test");

test("serach test", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });

  await page.goto("https://demowebshop.tricentis.com/login");

  await page.waitForTimeout(2000);

  await page.fill("#small-searchterms", "laptop");

  await page.waitForTimeout(2000);

  await page.click(".search-box-button");
  await page.waitForTimeout(3000);
});
