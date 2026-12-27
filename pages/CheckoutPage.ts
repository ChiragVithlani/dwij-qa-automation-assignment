
import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async checkout(firstName: string, lastName: string, postalCode: string) {
    await this.page.getByRole('button', { name: 'Checkout' }).click();

    await this.page.getByPlaceholder('First Name').fill(firstName);
    await this.page.getByPlaceholder('Last Name').fill(lastName);
    await this.page.getByPlaceholder('Zip/Postal Code').fill(postalCode);

    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async verifyTotals(price1: number, price2: number) {
    const itemText = await this.page
      .locator('.summary_subtotal_label').innerText();

    const taxText = await this.page
      .locator('.summary_tax_label').innerText();

    const totalText = await this.page
      .locator('.summary_total_label').innerText();

    const itemTotal = Number(itemText.match(/\d+\.\d{2}$/)?.[0]);
    const tax = Number(taxText.match(/\d+\.\d{2}$/)?.[0]);
    const finalTotal = Number(totalText.match(/\d+\.\d{2}$/)?.[0]);

    const expectedItemTotal = Number((price1 + price2).toFixed(2));
    const expectedFinalTotal = Number((itemTotal + tax).toFixed(2));

    expect(itemTotal).toBe(expectedItemTotal);
    expect(finalTotal).toBe(expectedFinalTotal);
  }
}
