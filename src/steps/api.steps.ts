import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

type Product = { name: string; price: number; category: string };

When('I send a GET request to {string}', async function (this: CustomWorld, path: string) {
  this.response = await this.api.get(path);
});

When('I send a POST request to {string} with:', async function (this: CustomWorld, path: string, body: string) {
  this.response = await this.api.post(path, { data: JSON.parse(body) });
});

Then('I should receive a token', async function (this: CustomWorld) {
  this.token = (await this.response.json()).token;
  expect(this.token).toBeTruthy();
});

Then('the response message should be {string}', async function (this: CustomWorld, message: string) {
  expect((await this.response.json()).message).toBe(message);
});

Given('I have a token for {string}', async function (this: CustomWorld, email: string) {
  const response = await this.api.post('auth/login', { data: { email, password: 'Demo@1234' } });
  this.token = (await response.json()).token;
});

When('I send a GET request to {string} with my token', async function (this: CustomWorld, path: string) {
  this.response = await this.api.get(path, { headers: { Authorization: `Bearer ${this.token}` } });
});

Then('the response status should be {int}', async function (this: CustomWorld, status: number) {
  expect(this.response.status()).toBe(status);
});

Then('the response should contain {int} products', async function (this: CustomWorld, count: number) {
  const products: Product[] = await this.response.json();
  expect(products).toHaveLength(count);
});

Then('every product should have a name and a price', async function (this: CustomWorld) {
  const products: Product[] = await this.response.json();
  for (const product of products) {
    expect(product.name).toBeTruthy();
    expect(product.price, product.name).toBeGreaterThan(0);
  }
});
