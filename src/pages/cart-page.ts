import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly checkoutButton: Locator;
  readonly total: Locator;

  constructor(private readonly page: Page) {
    this.checkoutButton = page.getByRole('button', { name: 'Proceed to Checkout' });
    this.total = page.getByText('Total', { exact: true }).locator('..');
  }

  async open() {
    await this.page.getByRole('banner').getByRole('link', { name: 'Cart' }).click();
  }

  item(product: string) {
    return this.page.locator('.card').filter({ has: this.page.getByRole('heading', { name: product }) });
  }

  async remove(product: string) {
    await this.item(product).getByRole('button', { name: 'Remove' }).click();
  }
}
