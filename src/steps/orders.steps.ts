import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { newCustomer } from '../data/customer';
import { CustomWorld } from '../support/world';

Given('I am a new customer', async function (this: CustomWorld) {
  const session = await this.shopApi.register(newCustomer());
  this.token = session.token;
  await this.useSession(session);
});

Given('I have ordered {int} {string} for {price}', async function (this: CustomWorld, quantity: number, productName: string, total: number) {
  await this.shopApi.createOrder(this.token, { productName, quantity, total });
});

When('I open my orders', async function (this: CustomWorld) {
  await this.page.goto('/');
  await this.page.getByRole('link', { name: 'My Account' }).click();
  await this.page.getByRole('button', { name: /Orders/ }).click();
});

Then('I should see {int} order(s) with the total {price}', async function (this: CustomWorld, count: number, total: number) {
  await expect(this.page.getByRole('button', { name: `Orders (${count})` })).toBeVisible();
  await expect(this.page.getByText(`$${total}`, { exact: true }).first()).toBeVisible();
});
