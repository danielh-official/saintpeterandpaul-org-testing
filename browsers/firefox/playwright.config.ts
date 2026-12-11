import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '../../tests',
  testMatch: 'a11y.spec.ts',
  use: { baseURL: 'https://dev.saintpeterandpaul.org', browserName: 'firefox', trace: 'retain-on-failure' },
});
