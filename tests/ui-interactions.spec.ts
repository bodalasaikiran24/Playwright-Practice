import { test, expect } from '@playwright/test';

test('Automate textboxes, radio buttons, checkboxes, dropdowns, and alerts', async ({ page }) => {
  // 1. Launch the practice website
  await page.goto('https://testautomationpractice.blogspot.com/');
  //await expect(page).toHaveTitle(/Automation Testing Practice/);

  // 2. Text Inputs (using built-in placeholders & IDs)
  await page.getByPlaceholder('Enter Name').fill('Vara Prasad');
  await page.getByPlaceholder('Enter EMail').fill('varaprasad.test@example.com');
  await page.getByPlaceholder('Enter Phone').fill('9876543210');
  await page.locator('#textarea').fill('Hyderabad, Telangana');

  // 3. Radio Button (check & assert)
  const maleRadio = page.locator('#male');
  await maleRadio.check();
  await expect(maleRadio).toBeChecked();

  // 4. Multiple Checkboxes (looping cleanly in TypeScript)
  const days = ['sunday', 'wednesday', 'friday'];
  for (const day of days) {
    const checkbox = page.locator(`#${day}`);
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }

  // 5. Static Dropdown (<select> element)
  // Select by visible label, value, or index (replaces Selenium's Select class)
  const countryDropdown = page.locator('#country');
  await countryDropdown.selectOption({ label: 'India' });
  await expect(countryDropdown).toHaveValue('india');

  // Multi-select list box
  await page.locator('#colors').selectOption(['Blue', 'Green']);

  // 6. JavaScript Alert / Confirmation Dialog
  // Register the event listener BEFORE clicking the button that triggers the alert
  page.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('confirm');
    expect(dialog.message()).toContain('Press a button!');
    await dialog.accept(); // Use dialog.dismiss() to click Cancel
  });
  await page.getByRole('button', { name: 'Confirmation Alert' }).click();
  await expect(page.locator('#demo')).toHaveText('You pressed OK!');

  // 7. Hover & Double-Click
  await page.getByRole('button', { name: 'Copy Text' }).dblclick();
  await expect(page.locator('#field2')).toHaveValue('Hello World!');
});
