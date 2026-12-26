import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('I am on the registration page', async function (this: CustomWorld) {
  await this.page.goto('http://localhost:5173/register');
});

async function fillForm(world: CustomWorld, password: string, repeat: string) {
  world.email = `priya.${Date.now()}@example.com`;
  await world.page.getByPlaceholder('John Doe').fill('Priya Sharma');
  await world.page.getByPlaceholder('you@example.com').fill(world.email);
  await world.page.getByLabel('Female', { exact: true }).check();
  await world.page.locator('input[type="date"]').fill('1995-08-21');
  await world.page.getByPlaceholder('Create a strong password').fill(password);
  await world.page.getByPlaceholder('Re-enter your password').fill(repeat);
}

When('I fill in the registration form with my details', async function (this: CustomWorld) {
  await fillForm(this, 'Welcome@123', 'Welcome@123');
});

When('I fill in the registration form with password {string} and repeat {string}', async function (this: CustomWorld, password: string, repeat: string) {
  await fillForm(this, password, repeat);
});

When('I submit the registration form', async function (this: CustomWorld) {
  await this.page.getByRole('button', { name: 'Create Account' }).click();
});

Then('I should see the message {string}', async function (this: CustomWorld, message: string) {
  await expect(this.page.getByText(message)).toBeVisible();
});
