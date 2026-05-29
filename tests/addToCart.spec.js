import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com");});


  test("addToCart", async ({ page }) => {
  

  await page.locator(".top-menu").getByRole("link", { name: "Books" }).click();

  await page.getByRole("button", { name: "add to cart" }).first().click();
  await page.getByRole("button", { name: "add to cart" }).nth(1).click();

  await expect(page.locator(".content")).toContainText(
    "The product has been added to your shopping cart",
  );
});
