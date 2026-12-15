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

