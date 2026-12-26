import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('I am on the login page', async function (this: CustomWorld) {
  await this.page.goto('http://localhost:5173/login');
});

When('I login with email {string} and password {string}', async function (this: CustomWorld, email: string, password: string) {
  this.email = email;
  await this.page.getByPlaceholder('you@example.com').fill(email);
  await this.page.getByPlaceholder('Enter your password').fill(password);
  await this.page.getByRole('button', { name: 'Sign In' }).click();
});

Then('I should see the greeting {string}', async function (this: CustomWorld, greeting: string) {
  await expect(this.page.getByText(greeting)).toBeVisible();
});

Then('I should see the login error {string}', async function (this: CustomWorld, message: string) {
  await expect(this.page.getByText(message)).toBeVisible();
});

Then('I should still be on the login page', async function (this: CustomWorld) {
  await expect(this.page).toHaveURL(/\/login$/);
});

Then('my account page should show my email', async function (this: CustomWorld) {
  await this.page.getByRole('link', { name: 'My Account' }).click();
  await expect(this.page.getByText(this.email)).toBeVisible();
});
