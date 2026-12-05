// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env file
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './tests',
  // Run tests inside files in parallel
  fullyParallel: true,
  // Fail CI build if test.only is accidentally committed
  forbidOnly: !!process.env.CI,
  // Retry failing tests twice on CI, zero locally
  retries: process.env.CI ? 2 : 0,
  // Limit parallel workers on CI for stability
  workers: process.env.CI ? 1 : undefined,
  // Generate interactive HTML report
  reporter: 'html',

  use: {
    // Base URL for relative navigation like page.goto('/')
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
    // Map getByTestId() to SauceDemo's data-test attribute
    testIdAttribute: 'data-test',
    // Record trace on first retry for debugging
    trace: 'on-first-retry',
    // Capture screenshot only when a test fails
    screenshot: 'only-on-failure',
  },

  // Run tests on Chromium browser only
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});