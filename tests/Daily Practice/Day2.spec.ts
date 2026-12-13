import { test, expect } from '@playwright/test';

test('Day 2 - Live Website Radio, Checkboxes & Dropdown', async ({ page }) => {
  // 1. అదే ప్రాక్టీస్ సైట్ ఓపెన్ చేయడం
  const practiceUrl = 'https://rahulshettyacademy.com' + '/AutomationPractice/';
  await page.goto(practiceUrl, { waitUntil: 'domcontentloaded' });

  // 2. RADIO BUTTON: 'Radio2' సెలెక్ట్ చేయడం
  const radio2 = page.locator('input[value="radio2"]');
  await radio2.check();
  await expect(radio2).toBeChecked();

  // 3. CHECKBOXES: Option1 టిక్ చేసి, మళ్ళీ అన్‌చెక్ చేయడం
  const checkBox1 = page.locator('#checkBoxOption1');
  await checkBox1.check();
  await expect(checkBox1).toBeChecked();

  await checkBox1.uncheck();
  await expect(checkBox1).not.toBeChecked();

  // 4. DROPDOWN: 'Option2' సెలెక్ట్ చేయడం (No Select class needed!)
  const dropdown = page.locator('#dropdown-class-example');
  await dropdown.selectOption('option2');
  await expect(dropdown).toHaveValue('option2');
});
