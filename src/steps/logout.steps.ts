import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('I am logged in as {string}', async function (this: CustomWorld, email: string) {
  const session = await this.shopApi.login(email, 'Demo@1234');
  this.token = session.token;
  await this.useSession(session);
});

When('I log out', async function (this: CustomWorld) {
  await this.page.goto('/');
  await this.page.getByRole('button', { name: 'Logout' }).click();
});

Then('I should be a guest again', async function (this: CustomWorld) {
  const header = this.page.getByRole('banner');
  await expect(header.getByRole('link', { name: 'Login' })).toBeVisible();
});
