import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('I am on the registration page', async function (this: CustomWorld) {
  await this.page.goto('http://localhost:5173/register');
});

type Details = { name: string; email?: string; gender: string; birthday: string; password: string; repeat: string };

const defaults: Details = {
  name: 'Priya Sharma',
  gender: 'Female',
  birthday: '1995-08-21',
  password: 'Welcome@123',
  repeat: 'Welcome@123',
};

async function fillForm(world: CustomWorld, changes: Partial<Details> = {}) {
  for (const field of Object.keys(changes)) {
    if (!(field in defaults) && field !== 'email') throw new Error(`Unknown field in the table: "${field}"`);
  }
  const details = { ...defaults, ...changes };
  world.email = details.email ?? `priya.${Date.now()}@example.com`;
  const { page } = world;
  await page.getByPlaceholder('John Doe').fill(details.name);
  await page.getByPlaceholder('you@example.com').fill(world.email);
  await page.getByLabel(details.gender, { exact: true }).check();
  await page.locator('input[type="date"]').fill(details.birthday);
  await page.getByPlaceholder('Create a strong password').fill(details.password);
  await page.getByPlaceholder('Re-enter your password').fill(details.repeat);
}

When('I fill in the registration form with my details', async function (this: CustomWorld) {
  await fillForm(this);
});

When('I fill in the registration form with password {string} and repeat {string}', async function (this: CustomWorld, password: string, repeat: string) {
  await fillForm(this, { password, repeat });
});

When('I fill in the registration form with these details:', async function (this: CustomWorld, table: DataTable) {
  await fillForm(this, table.rowsHash());
});

When('I fill in the registration form with the email {string}', async function (this: CustomWorld, email: string) {
  await fillForm(this, { email });
});

When('I submit the registration form', async function (this: CustomWorld) {
  await this.page.getByRole('button', { name: 'Create Account' }).click();
});

Then('I should see the message {string}', async function (this: CustomWorld, message: string) {
  await expect(this.page.getByText(message)).toBeVisible();
});
