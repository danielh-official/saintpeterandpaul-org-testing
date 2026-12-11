import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  use: { trace: 'retain-on-failure' },
  projects: [
    // a11y and Lighthouse run on dev only until the redesign is migrated to the live site.
    { name: 'live', testMatch: 'redirects.spec.ts', use: { baseURL: 'https://saintpeterandpaul.org' } },
    { name: 'dev', testMatch: ['a11y.spec.ts', 'lighthouse.spec.ts'], use: { baseURL: 'https://dev.saintpeterandpaul.org' } },
  ],
});
