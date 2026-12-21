import { test, expect } from '@playwright/test';

test('Day 1 - Real Time Simple Locators', async ({ page }) => {
  //
const practiceUrl = 'https://rahulshettyacademy.com' + '/AutomationPractice/';
await page.goto(practiceUrl,{waitUntil: 'domcontentloaded'});




  // 2. getByText: 
  await expect(page.getByText('Practice Page')).toBeVisible();

  // 3. getByPlaceholder: 'Enter Your Name' 
  await page.getByPlaceholder('Enter Your Name').fill('vara prasad chintala');

  // 4. getByPlaceholder: 'Type to Select Countries' 
  await page.getByPlaceholder('Enter Your Name').fill('India');
 // await page.getByPlaceholder('Type to Select Countries').fill('India');
  
});
