import { BeforeAll, Before, After, AfterAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, devices, type Browser } from '@playwright/test';
import { CustomWorld } from './world';
import { config } from './config';

let browser: Browser;

setDefaultTimeout(60_000);

BeforeAll(async function () {
  browser = await chromium.launch({ headless: config.headless, slowMo: config.slowMo });
});

Before(async function (this: CustomWorld, { pickle }) {
  const isMobile = pickle.tags.some((tag) => tag.name === '@mobile');
  this.context = await browser.newContext({ baseURL: config.baseURL, ...(isMobile && devices['Pixel 7']) });
  this.page = await this.context.newPage();
  await this.context.tracing.start({ screenshots: true, snapshots: true, sources: true });
  this.page.setDefaultTimeout(10_000);
});

After(async function (this: CustomWorld, { pickle, result }) {
  if (result?.status === Status.FAILED) {
    const name = pickle.name.replace(/\W+/g, '-');
    const image = await this.page.screenshot({ path: `test-results/${name}.png` });
    this.attach(image, 'image/png');
    await this.context.tracing.stop({ path: `test-results/${name}.zip` });
  }
  await this.context?.close();
});

AfterAll(async function () {
  await browser.close();
});
