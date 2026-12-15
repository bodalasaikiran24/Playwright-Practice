import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: 'html',

  use: {
    ignoreHTTPSErrors: true,
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'on', // <-- ప్రతి టెస్ట్ పూర్తయ్యాక స్క్రీన్‌షాట్ తీస్తుంది
    video: 'on',      // <-- ప్రతి టెస్ట్ ఎగ్జిక్యూషన్ వీడియో కూడా రికార్డ్ అవుతుంది
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
2