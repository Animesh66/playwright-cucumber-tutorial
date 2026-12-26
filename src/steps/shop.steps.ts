import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('I am on the shop page', async function (this: CustomWorld) {
  await this.shopPage.open();
});

When('I choose/select the category {string}', async function (this: CustomWorld, category: string) {
  await this.shopPage.chooseCategory(category);
});

Then('I should see {int} product(s)', async function (this: CustomWorld, count: number) {
  await expect(this.shopPage.addToCartButtons).toHaveCount(count);
});
