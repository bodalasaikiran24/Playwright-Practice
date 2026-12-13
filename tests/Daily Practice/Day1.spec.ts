import { test, expect } from '@playwright/test';

test('Day 1 - Real Time Simple Locators', async ({ page }) => {
  // 1. ఒకే ప్రాక్టీస్ సైట్ ఓపెన్ చేయడం
  const practiceUrl = 'https://rahulshettyacademy.com' + '/AutomationPractice/';
  await page.goto(practiceUrl, { waitUntil: 'domcontentloaded' });

  // 2. getByText: పేజీ హెడ్డింగ్ కనిపిస్తుందా అని చెక్ చేయడం
  await expect(page.getByText('Practice Page')).toBeVisible();

  // 3. getByPlaceholder: 'Enter Your Name' బాక్స్ లో పేరు టైప్ చేయడం
  await page.getByPlaceholder('Enter Your Name').fill('Vara Prasad');

  // 4. getByPlaceholder: 'Type to Select Countries' బాక్స్ లో India టైప్ చేయడం
  await page.getByPlaceholder('Type to Select Countries').fill('India');
});


// import {test, expect } from '@playwright/test';

// test('login' , async({page}) =>{
//     await page.goto('https://saucedemo.com');

//     await page.getByPlaceholder('Username').fill('standard_user');
//      await page.getByPlaceholder('Password').fill('secret_sauce');
    
//     //await page.getByTestId('password').fill('secret_sauce');

//     await page.getByRole('button', {name : 'Login'}).click();

//     await expect(page.getByText('Products')).toBeVisible();
//      await page.locator('.inventory_item')
//             .filter({ hasText: 'Sauce Labs Backpack' })
//             .getByRole('button', { name: 'Add to cart' })
//             .click();

//   // 6. Cart icon మీద '1' వచ్చిందో లేదో చెక్ చేయండి
//   await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

// } )