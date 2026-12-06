import { test, expect } from '../../fixtures/baseTest';
import checkoutData from '../../data/checkoutData.json';

test.describe('SauceDemo E2E Checkout Flow', () => {
  test(
    'authenticated user can add items to cart and complete checkout',
    { tag: ['@smoke', '@e2e'] },
    async ({ page, inventoryPage, cartPage, checkoutPage }) => {
      const { firstName, lastName, postalCode } = checkoutData.customer;

      // Navigate directly to inventory using saved auth state
      await page.goto('/inventory.html');
      await expect(inventoryPage.heading).toBeVisible();

      // Add products from test data to cart
      for (const product of checkoutData.products) {
        await inventoryPage.addProductToCart(product);
      }
      await expect(inventoryPage.cartBadge).toHaveText(String(checkoutData.products.length));

      // Open cart and verify item count
      await inventoryPage.goToCart();
      await expect(page).toHaveURL(/.*cart\.html/);
      await expect(cartPage.cartItems).toHaveCount(checkoutData.products.length);

      // Fill customer checkout details and verify total
      await cartPage.proceedToCheckout();
      await checkoutPage.fillCustomerInfo(firstName, lastName, postalCode);
      await expect(page).toHaveURL(/.*checkout-step-two\.html/);
      await expect(checkoutPage.totalLabel).toContainText(checkoutData.expectedTotal);

      // Finish order and verify confirmation
      await checkoutPage.finishOrder();
      await expect(page).toHaveURL(/.*checkout-complete\.html/);
      await expect(checkoutPage.completeHeading).toBeVisible();
    }
  );
});