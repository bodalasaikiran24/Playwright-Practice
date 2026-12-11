import { test, expect } from '@playwright/test';

test('Launch SauceDemo and verify successful login', async ({ page }) => {
  // 1. Launch the website (similar to driver.get() in Selenium)
  await page.goto('https://www.saucedemo.com/');

  // 2. Verify page title
  await expect(page).toHaveTitle('Swag Labs');

  // 3. Locate elements & enter credentials (auto-waits automatically)
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // 4. Verify navigation & products heading on the inventory page
  await expect(page).toHaveURL(/.*inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');
});