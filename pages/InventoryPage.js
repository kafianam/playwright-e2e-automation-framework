export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByTestId('title');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.itemPrices = page.getByTestId('inventory-item-price');
  }

  async addProductToCart(productName) {
    const itemCard = this.page.getByTestId('inventory-item').filter({ hasText: productName });
    await itemCard.getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProductFromCart(productName) {
    const itemCard = this.page.getByTestId('inventory-item').filter({ hasText: productName });
    await itemCard.getByRole('button', { name: 'Remove' }).click();
  }

  async sortBy(optionValue) {
    await this.sortDropdown.selectOption(optionValue);
  }

  async getAllPrices() {
    const priceTexts = await this.itemPrices.allTextContents();
    return priceTexts.map((text) => parseFloat(text.replace('$', '').trim()));
  }

  async goToCart() {
    await this.cartLink.click();
  }
}