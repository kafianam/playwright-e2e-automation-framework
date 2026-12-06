import { test, expect } from '../../fixtures/baseTest';
import { ProductsApi } from '../../api/productsApi';

test.describe('Day 5: API + UI Hybrid Verification Flow', () => {
  test(
    'should verify API product response and add matching item in UI',
    { tag: ['@api', '@hybrid'] },
    async ({ page, request, inventoryPage }) => {
      const productsApi = new ProductsApi(request);

      // Step 1: Verify backend product API contract and status
      const apiResponse = await productsApi.getProductById(1);
      expect(apiResponse.status()).toBe(200);

      const productData = await apiResponse.json();
      expect(productData).toHaveProperty('id', 1);
      expect(typeof productData.title).toBe('string');

      // Step 2: Verify UI inventory state using saved storageState session
      await page.goto('/inventory.html');
      await expect(inventoryPage.heading).toBeVisible();
      await inventoryPage.addProductToCart('Sauce Labs Backpack');
      await expect(inventoryPage.cartBadge).toHaveText('1');
    }
  );
});