import type { Page } from '@playwright/test';

export type Card = { number: string; name: string; expiry: string; cvv: string };

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async pay(card: Card) {
    await this.page.getByPlaceholder('1234 5678 9012 3456').fill(card.number);
    await this.page.getByPlaceholder('John Doe').fill(card.name);
    await this.page.getByPlaceholder('MM/YY').fill(card.expiry);
    await this.page.getByPlaceholder('123', { exact: true }).fill(card.cvv);
    await this.page.getByRole('button', { name: /Pay \$/ }).click();
  }
}
