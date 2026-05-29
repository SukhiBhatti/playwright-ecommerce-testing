const { test, expect } = require("@playwright/test");

test("register test", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });

  await page.goto("https://demowebshop.tricentis.com/login");
  await page.waitForTimeout(2000);

  await page.click(".ico-register");
  await page.waitForTimeout(2000);

  await page.check("#gender-male");
  //await page.waitForTimeout(2000);

  await page.fill("#FirstName", "sukhi");
  //await page.waitForTimeout(2000);

  await page.fill("#LastName", "bhatti");
  //await page.waitForTimeout(2000);

  await page.fill("#Email", "sukhi000231@gmail.com");
 // await page.waitForTimeout(2000);

  await page.fill("#Password", "sukhiAW123");
 // await page.waitForTimeout(2000);

  await page.fill("#ConfirmPassword", "sukhiAW123");
  //await page.waitForTimeout(2000);

  await page.click("#register-button");
  //await page.waitForTimeout(2000);

  await page.pause();
});
