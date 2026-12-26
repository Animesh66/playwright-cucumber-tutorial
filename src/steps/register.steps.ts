import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { newCustomer } from '../data/customer';
import { CustomWorld } from '../support/world';

Given('I am on the registration page', async function (this: CustomWorld) {
  await this.registerPage.open();
});

When('I fill in the registration form with my details', async function (this: CustomWorld) {
  await this.registerPage.fill(newCustomer());
});

When('I fill in the registration form with password {string} and repeat {string}', async function (this: CustomWorld, password: string, repeat: string) {
  await this.registerPage.fill(newCustomer({ password, repeat }));
});

When('I fill in the registration form with these details:', async function (this: CustomWorld, table: DataTable) {
  await this.registerPage.fill(newCustomer(table.rowsHash()));
});

When('I fill in the registration form with the email {string}', async function (this: CustomWorld, email: string) {
  await this.registerPage.fill(newCustomer({ email }));
});

When('I submit the registration form', async function (this: CustomWorld) {
  await this.registerPage.submitButton.click();
});

Then('I should see the message {string}', async function (this: CustomWorld, message: string) {
  await expect(this.page.getByText(message)).toBeVisible();
});
