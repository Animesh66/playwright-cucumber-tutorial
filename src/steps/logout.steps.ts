import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('I am logged in as {string}', async function (this: CustomWorld, email: string) {
  await this.page.goto('http://localhost:5173/login');
  await this.page.getByPlaceholder('you@example.com').fill(email);
  await this.page.getByPlaceholder('Enter your password').fill('Demo@1234');
  await this.page.getByRole('button', { name: 'Sign In' }).click();
  await expect(this.page.getByText('Hi, ')).toBeVisible();
});

When('I log out', async function (this: CustomWorld) {
  await this.page.getByRole('button', { name: 'Logout' }).click();
});

Then('I should be a guest again', async function (this: CustomWorld) {
  const header = this.page.getByRole('banner');
  await expect(header.getByRole('link', { name: 'Login' })).toBeVisible();
});
