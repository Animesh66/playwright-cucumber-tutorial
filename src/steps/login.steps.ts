import { Given, When, Then, After } from '@cucumber/cucumber';
import { chromium, expect, type Browser, type Page } from '@playwright/test';

let browser: Browser;
let page: Page;

After(async function () {
  await browser?.close();
});

Given('I am on the login page', async function () {
  browser = await chromium.launch({ headless: false, slowMo: 400 });
  page = await browser.newPage();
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
