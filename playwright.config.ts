
import { defineConfig } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  fullyParallel: false,
  workers: 1,
  retries: 1,
  timeout: 90000,

  expect: {
    timeout: 25000,
  },

  reporter: 'html',

  use: {
    baseURL: 'https://www.saucedemo.com',
    browserName: 'chromium',
    headless: true,
    screenshot: 'only-on-failure',
    navigationTimeout: 60000,
    trace: 'retain-on-failure',

  },

});
