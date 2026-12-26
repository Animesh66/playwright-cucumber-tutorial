import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { page } from '../support/hooks';

Given('I am on the login page', async function () {
  await page.goto('http://localhost:5173/login');
});

When('I login with email {string} and password {string}', async function (email: string, password: string) {
  await page.getByPlaceholder('you@example.com').fill(email);
  await page.getByPlaceholder('Enter your password').fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();
});

Then('I should see the greeting {string}', async function (greeting: string) {
  await expect(page.getByText(greeting)).toBeVisible();
});

Then('I should see the login error {string}', async function (message: string) {
  await expect(page.getByText(message)).toBeVisible();
});

Then('I should still be on the login page', async function () {
  await expect(page).toHaveURL(/\/login$/);
});
