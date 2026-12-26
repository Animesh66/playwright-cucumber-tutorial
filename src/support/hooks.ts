import { BeforeAll, Before, After, AfterAll } from '@cucumber/cucumber';
import { chromium, type Browser } from '@playwright/test';
import { CustomWorld } from './world';

let browser: Browser;

BeforeAll(async function () {
  browser = await chromium.launch({ headless: false, slowMo: 300 });
});

Before(async function (this: CustomWorld) {
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld, { pickle, result }) {
  console.log(`${result?.status}: ${pickle.name}`);
  await this.context?.close();
});

AfterAll(async function () {
  await browser.close();
});
