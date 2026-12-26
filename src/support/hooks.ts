import { BeforeAll, Before, After, AfterAll } from '@cucumber/cucumber';
import { chromium, type Browser, type BrowserContext, type Page } from '@playwright/test';

let browser: Browser;
let context: BrowserContext;
export let page: Page;

BeforeAll(async function () {
  browser = await chromium.launch({ headless: false, slowMo: 300 });
});

Before(async function () {
  context = await browser.newContext();
  page = await context.newPage();
});

After(async function ({ pickle, result }) {
  console.log(`${result?.status}: ${pickle.name}`);
  await context?.close();
});

AfterAll(async function () {
  await browser.close();
});
