import { BeforeAll, Before, After, AfterAll, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, devices, type Browser } from '@playwright/test';
import { CustomWorld } from './world';

let browser: Browser;

setDefaultTimeout(60_000);

BeforeAll(async function () {
  browser = await chromium.launch({ headless: false, slowMo: 300 });
});

Before(async function (this: CustomWorld, { pickle }) {
  const isMobile = pickle.tags.some((tag) => tag.name === '@mobile');
  this.context = await browser.newContext(isMobile ? devices['Pixel 7'] : {});
  this.page = await this.context.newPage();
  this.page.setDefaultTimeout(10_000);
});

After(async function (this: CustomWorld, { pickle, result }) {
  console.log(`${result?.status}: ${pickle.name}`);
  await this.context?.close();
});

AfterAll(async function () {
  await browser.close();
});
