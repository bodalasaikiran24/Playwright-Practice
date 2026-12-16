import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: 'html',

  use: {
    ignoreHTTPSErrors: true,
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'on', // 
    video: 'on',      //
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
2