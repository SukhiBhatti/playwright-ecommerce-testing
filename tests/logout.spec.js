const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {

 await page.goto('https://demowebshop.tricentis.com/login');});
 test("logout", async ({ page }) => {
  // Open login page
 



  // Enter email
  await page.fill('#Email', 'abcabc001@gmail.com');

  

  // Enter password
  await page.fill('#Password', '123456');

  // Wait
  await page.waitForTimeout(2000);

  // Click login
  await page.click('input.login-button');

  await page.getByRole("link", { name: "Log out" }).click();

await expect(
  page.getByRole('link', { name: 'Log in' })
).toBeVisible();

});