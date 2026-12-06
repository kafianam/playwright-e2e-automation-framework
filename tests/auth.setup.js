import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate as standard user', async ({ page }) => {
  const username = (process.env.SAUCE_USERNAME || 'standard_user').trim();
  const password = (process.env.SAUCE_PASSWORD || 'secret_sauce').trim();

  await page.goto('/');
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();

  const errorBanner = page.locator('[data-test="error"]');
  if (await errorBanner.isVisible().catch(() => false)) {
    const errText = await errorBanner.textContent();
    throw new Error(`SauceDemo login failed for "${username}": ${errText}`);
  }

  await expect(page).toHaveURL(/inventory\.html/, { timeout: 15000 });
  await page.context().storageState({ path: authFile });
});