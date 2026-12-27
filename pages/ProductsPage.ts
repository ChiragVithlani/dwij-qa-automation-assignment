import { Page, expect } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async sortPriceLowToHigh() {
    await this.page.
    locator('[data-test="product-sort-container"]')
    .selectOption('lohi');
  }

  async verifyPricesAscending() {
    const priceElements = this.page.locator('.inventory_item_price');

    await expect(priceElements.first()).toBeVisible();

    const prices = await priceElements.allTextContents();

    const numericPrices = prices.map(price =>
      Number(price.replace('$', '').trim())
    );

    const sortedPrices = [...numericPrices].sort((a, b) => a - b);

    expect(numericPrices).toEqual(sortedPrices);
  }


async addProduct(productName: string) {
  const product = this.page
    .locator('.inventory_item')
    .filter({ hasText: productName });

  const priceText = await product
    .locator('.inventory_item_price')
    .innerText();

  await product
    .getByRole('button', { name: 'Add to cart' })
    .click();

  return Number(priceText.replace('$', '').trim());
}

async verifyCartBadge() {
  await expect(this.page.locator('.shopping_cart_badge'))
    .toHaveText('2');
}

async openCart() {
  await this.page.locator('.shopping_cart_link').click();
}

}
