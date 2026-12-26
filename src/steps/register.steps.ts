import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('I am on the registration page', async function (this: CustomWorld) {
  await this.page.goto('http://localhost:5173/register');
});

When('I fill in the registration form with my details', async function (this: CustomWorld) {
  this.email = `priya.${Date.now()}@example.com`;
  await this.page.getByPlaceholder('John Doe').fill('Priya Sharma');
  await this.page.getByPlaceholder('you@example.com').fill(this.email);
  await this.page.getByLabel('Female', { exact: true }).check();
  await this.page.locator('input[type="date"]').fill('1995-08-21');
  await this.page.getByPlaceholder('Create a strong password').fill('Welcome@123');
  await this.page.getByPlaceholder('Re-enter your password').fill('Welcome@123');
});

When('I submit the registration form', async function (this: CustomWorld) {
  await this.page.getByRole('button', { name: 'Create Account' }).click();
});

Then('I should see the message {string}', async function (this: CustomWorld, message: string) {
  await expect(this.page.getByText(message)).toBeVisible();
});
