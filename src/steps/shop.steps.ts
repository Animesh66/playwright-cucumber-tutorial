import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('I am on the shop page', async function (this: CustomWorld) {
  await this.page.goto('http://localhost:5173/shop');
});

When('I choose/select the category {string}', async function (this: CustomWorld, category: string) {
  await this.page.getByRole('button', { name: category, exact: true }).click();
});

Then('I should see {int} product(s)', async function (this: CustomWorld, count: number) {
  const buttons = this.page.getByRole('button', { name: 'Add to Cart' });
  await expect(buttons).toHaveCount(count);
});
