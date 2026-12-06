import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import testCases from '../../data/testCases.json';

test.describe('Negative and Data-Driven Login Tests', () => {
  // Use clean unauthenticated context so logged-in storageState does not interfere
  test.use({ storageState: { cookies: [], origins: [] } });

  for (const userCase of testCases.invalidUsers) {
    test(
      `should show error for ${userCase.caseName}`,
      { tag: ['@negative', '@regression'] },
      async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login(userCase.username, userCase.password);

        await expect(loginPage.errorBanner).toBeVisible();
        await expect(loginPage.errorBanner).toContainText(userCase.expectedError);
      }
    );
  }
});