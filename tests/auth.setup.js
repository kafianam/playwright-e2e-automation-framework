import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.resolve(__dirname, '../playwright/.auth/user.json');

setup('authenticate as standard user', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(process.env.SAUCE_USERNAME);
  await page.getByPlaceholder('Password').fill(process.env.SAUCE_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify successful login and inventory page load
  await expect(page).toHaveURL(/.*inventory\.html/);
  await expect(page.getByTestId('title')).toBeVisible();

  // Save authenticated session state
  await page.context().storageState({ path: authFile });
});