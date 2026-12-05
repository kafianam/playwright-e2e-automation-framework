import { test, expect } from '../../fixtures/baseTest';

test.describe('SauceDemo E2E Checkout Flow', () => {
  test(
    'user can login, add items to cart, and complete checkout',
    { tag: ['@smoke', '@e2e'] },
    async ({ page, loginPage, inventoryPage, cartPage, checkoutPage }) => {
      // ১. লগইন ধাপ
      await loginPage.open();
      await loginPage.login('standard_user', 'secret_sauce');
      await expect(page).toHaveURL(/.*inventory\.html/);
      await expect(inventoryPage.heading).toBeVisible();

      // ২. দুটি প্রোডাক্ট কার্টে যুক্ত করা ও ব্যাজ যাচাই
      await inventoryPage.addProductToCart('Sauce Labs Backpack');
      await inventoryPage.addProductToCart('Sauce Labs Bike Light');
      await expect(inventoryPage.cartBadge).toHaveText('2');

      // ৩. কার্টে গিয়ে আইটেম সংখ্যা যাচাই
      await inventoryPage.goToCart();
      await expect(page).toHaveURL(/.*cart\.html/);
      await expect(cartPage.cartItems).toHaveCount(2);

      // ৪. চেকআউট তথ্য পূরণ ও টোটাল যাচাই
      await cartPage.proceedToCheckout();
      await checkoutPage.fillCustomerInfo('Mahmudul', 'Anam', '1219');
      await expect(page).toHaveURL(/.*checkout-step-two\.html/);
      await expect(checkoutPage.totalLabel).toContainText('$43.18');

      // ৫. অর্ডার ফিনিশ ও কনফার্মেশন যাচাই
      await checkoutPage.finishOrder();
      await expect(page).toHaveURL(/.*checkout-complete\.html/);
      await expect(checkoutPage.completeHeading).toBeVisible();
    }
  );
});