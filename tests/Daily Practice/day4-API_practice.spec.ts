import { test, expect } from '@playwright/test';

// 1. UI Test: Login + Dropdown Sort + Add to Cart
test('Day 4 UI Practice - Login, Sort and Cart', async ({ page }) => {
  await page.goto('https://saucedemo.com');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Products')).toBeVisible();

  await page.locator('.product_sort_container').selectOption('lohi');

  await page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack' })
    .getByRole('button', { name: 'Add to cart' })
    .click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

// 2. Alert / Confirm Dialog Practice
test('Day 4 Alert Practice', async ({ page }) => {
  await page.setContent(`
    <button id="confirmBtn" onclick="document.getElementById('res').innerText = confirm('Are you sure?') ? 'Accepted' : 'Dismissed'">
      Click for JS Confirm
    </button>
    <p id="res"></p>
  `);

  page.on('dialog', async dialog => {
    expect(dialog.message()).toBe('Are you sure?');
    await dialog.accept();
  });

  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  await expect(page.locator('#res')).toHaveText('Accepted');
});

// 3. API GET + JSON Response Practice (Using Built-in Mock Route + Request)
test('Day 4 API Practice', async ({ request }) => {
  const response = await request.get('https://saucedemo.com');
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('text/html');
});
