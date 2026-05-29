const { test, expect } = require('@playwright/test');

test('Login Test', async ({ page }) => {

  // Slow down automation
  await page.setViewportSize({ width: 1280, height: 720 });

  // Open login page
  await page.goto('https://demowebshop.tricentis.com/login');

  // Wait 2 seconds
  await page.waitForTimeout(2000);

  // Enter email
  await page.fill('#Email', 'abcabc001@gmail.com');

  // Wait
  await page.waitForTimeout(2000);

  // Enter password
  await page.fill('#Password', '123456');

  // Wait
  await page.waitForTimeout(2000);

  // Click login
  await page.click('input.login-button');

  // Wait
  await page.waitForTimeout(3000);

});