export class InventoryPage {
  constructor(page) {
    this.page = page;
    // SauceDemo-তে 'Products' লেখাটি <span data-test="title"> ট্যাগে থাকে, heading ট্যাগে নয়
    this.heading = page.getByTestId('title');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async addProductToCart(productName) {
    const productCard = this.page
      .locator('.inventory_item')
      .filter({ hasText: productName });
    await productCard.getByRole('button', { name: 'Add to cart' }).click();
  }

  async goToCart() {
    await this.cartLink.click();
  }
}