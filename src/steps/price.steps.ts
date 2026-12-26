import { Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Then('the product {string} should cost {price}', async function (this: CustomWorld, name: string, price: number) {
  const card = this.page.locator('.card').filter({ hasText: name });
  await expect(card.getByText(`$${price}`, { exact: true })).toBeVisible();
});

Then('the product {string} {should} be on sale', async function (this: CustomWorld, name: string, expected: boolean) {
  const card = this.page.locator('.card').filter({ hasText: name });
  await expect(card.getByText('SALE')).toBeVisible({ visible: expected });
});

Then('I should see these prices:', async function (this: CustomWorld, table: DataTable) {
  for (const { product, price } of table.hashes()) {
    const card = this.page.locator('.card').filter({ hasText: product });
    await expect(card.getByText(price, { exact: true })).toBeVisible();
  }
});

Then('the card of {string} should contain:', async function (this: CustomWorld, name: string, text: string) {
  const card = this.page.locator('.card').filter({ hasText: name });
  for (const line of text.split('\n')) {
    await expect(card).toContainText(line);
  }
});
