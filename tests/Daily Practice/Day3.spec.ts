import { test, expect } from '@playwright/test';

test('Day 3 - Live Website Alerts & Frames Practice', async ({ page }) => {
  // URL కట్ అవ్వకుండా రెండు ముక్కలుగా కలిపి ఇస్తున్నాం
  const practiceUrl = 'https://rahulshettyacademy.com' + '/AutomationPractice/';
  await page.goto(practiceUrl, { waitUntil: 'domcontentloaded' });

  // 1. ALERT HANDLING
  page.on('dialog', async (dialog) => {
    console.log('Alert Message:', dialog.message());
    await dialog.accept();
  });
  

  await page.locator('#name').fill('Vara Prasad');
  await page.locator('#alertbtn').click();

  // 2. IFRAME HANDLING
  const frame = page.frameLocator('#courses-iframe');
  await frame.getByRole('link', { name: 'All Access plan' }).first().click();
  await expect(frame.locator('h1')).toContainText('All Access Subscription');
});
