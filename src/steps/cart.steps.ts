import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { testCard } from '../data/card';
import type { Card } from '../pages/checkout-page';
import { CustomWorld } from '../support/world';

Given('I have these products in my cart:', async function (this: CustomWorld, table: DataTable) {
  await this.shopPage.open();
  for (const [product] of table.raw()) {
    await this.shopPage.addToCart(product);
  }
});

When('I open my cart', async function (this: CustomWorld) {
  await this.cartPage.open();
});

When('I remove {string} from my cart', async function (this: CustomWorld, product: string) {
  await this.cartPage.open();
  await this.cartPage.remove(product);
});

Then('the total should be {price}', async function (this: CustomWorld, price: number) {
  await expect(this.cartPage.total).toContainText(`$${price}`);
});

async function goAndPay(world: CustomWorld, changes: Partial<Card> = {}) {
  await world.cartPage.open();
  await world.cartPage.checkoutButton.click();
  await world.checkoutPage.pay(testCard(changes));
}

When('I pay with a valid card', async function (this: CustomWorld) {
  await goAndPay(this);
});

When('I pay with card number {string}, expiry {string} and CVV {string}', async function (this: CustomWorld, number: string, expiry: string, cvv: string) {
  await goAndPay(this, { number, expiry, cvv });
});

Then('my order should be confirmed', async function (this: CustomWorld) {
  await expect(this.page.getByText('Payment Successful!')).toBeVisible();
});
