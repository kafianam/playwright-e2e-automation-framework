import { test, expect } from '@playwright/test';

test.describe('Advanced Playwright: Network Interception and Dialogs', () => {
  test(
    'should intercept and abort external analytics requests during inventory load',
    { tag: ['@advanced'] },
    async ({ page }) => {
      await page.route('**/*', async (route) => {
        const url = route.request().url();
        if (url.includes('backtrace.io') || url.includes('google-analytics')) {
          await route.abort();
          return;
        }
        await route.continue();
      });

      await page.goto('/inventory.html');
      await expect(page.getByTestId('title')).toBeVisible();
    }
  );

  test(
    'should fulfill a mocked JSON endpoint using page.route',
    { tag: ['@advanced'] },
    async ({ page }) => {
      const mockedPayload = {
        status: 'ok',
        items: [{ id: 101, name: 'Mocked QA Item', price: 29.99 }],
      };

      await page.route('**/api/mock-items', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(mockedPayload),
        });
      });

      await page.goto('/inventory.html');

      const responseData = await page.evaluate(async () => {
        const res = await fetch('/api/mock-items');
        return res.json();
      });

      expect(responseData).toEqual(mockedPayload);
    }
  );

  test(
    'should handle browser alert, confirm, and prompt dialogs',
    { tag: ['@advanced'] },
    async ({ page }) => {
      page.on('dialog', async (dialog) => {
        if (dialog.type() === 'prompt') {
          await dialog.accept('Playwright QA');
        } else {
          await dialog.accept();
        }
      });

      await page.setContent(`
        <button id="alert-btn" onclick="alert('Alert triggered')">Alert</button>
        <button id="confirm-btn" onclick="document.body.dataset.confirmed = String(confirm('Confirm action?'))">Confirm</button>
        <button id="prompt-btn" onclick="document.body.setAttribute('data-prompt-value', prompt('Enter value:') || '')">Prompt</button>
      `);

      await page.click('#alert-btn');
      await page.click('#confirm-btn');
      await page.click('#prompt-btn');

      await expect(page.locator('body')).toHaveAttribute('data-confirmed', 'true');
      await expect(page.locator('body')).toHaveAttribute('data-prompt-value', 'Playwright QA');
    }
  );
});