import { Page, Locator, test, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async loginToApp(user: string, pass: string) {
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
  }
}

// --- ఇక్కడ నుండి కింద ఉన్న లైన్లు యాడ్ చేసి Ctrl + S నొక్కండి ---
test('Day 5 - POM Login Test', async ({ page }) => {
  await page.goto('https://saucedemo.com', { waitUntil: 'domcontentloaded' });

  const loginPage = new LoginPage(page);
  await loginPage.loginToApp('standard_user', 'secret_sauce');

  await expect(page.getByText('Products')).toBeVisible();
});
