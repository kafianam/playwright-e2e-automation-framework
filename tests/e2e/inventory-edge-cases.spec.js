import { test, expect } from '../../fixtures/baseTest';
import testCases from '../../data/testCases.json';

test.describe('Inventory Edge Cases: Cart Removal and Price Sorting', () => {
  test(
    'should add items to cart, remove one, and clear badge when all removed',
    { tag: ['@regression', '@e2e'] },
    async ({ page, inventoryPage }) => {
      const [firstItem, secondItem] = testCases.cartEdgeCaseProducts;

      await page.goto('/inventory.html');
      await expect(inventoryPage.heading).toBeVisible();

      // Add two items and verify badge count is 2
      await inventoryPage.addProductToCart(firstItem);
      await inventoryPage.addProductToCart(secondItem);
      await expect(inventoryPage.cartBadge).toHaveText('2');

      // Remove one item and verify badge count drops to 1
      await inventoryPage.removeProductFromCart(firstItem);
      await expect(inventoryPage.cartBadge).toHaveText('1');

      // Remove remaining item and verify badge disappears
      await inventoryPage.removeProductFromCart(secondItem);
      await expect(inventoryPage.cartBadge).toBeHidden();
    }
  );

  test(
    'should sort products by price from low to high',
    { tag: ['@regression'] },
    async ({ page, inventoryPage }) => {
      await page.goto('/inventory.html');
      await expect(inventoryPage.heading).toBeVisible();

      await inventoryPage.sortBy('lohi');

      const actualPrices = await inventoryPage.getAllPrices();
      const expectedSortedPrices = [...actualPrices].sort((a, b) => a - b);

      expect(actualPrices).toEqual(expectedSortedPrices);
    }
  );
});