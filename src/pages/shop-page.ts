import type { Locator, Page } from '@playwright/test';

export class ShopPage {
  readonly addToCartButtons: Locator;

  constructor(private readonly page: Page) {
    this.addToCartButtons = page.getByRole('button', { name: 'Add to Cart' });
  }

  card(product: string) {
    return this.page.locator('.card').filter({ hasText: product });
  }

  async open() {
    await this.page.goto('http://localhost:5173/shop');
  }

  async chooseCategory(category: string) {
    await this.page.getByRole('button', { name: category, exact: true }).click();
  }

  async addToCart(product: string) {
    await this.card(product).getByRole('button', { name: 'Add to Cart' }).click();
  }
}
