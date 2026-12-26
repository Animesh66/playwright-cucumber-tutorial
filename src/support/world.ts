import { World, setWorldConstructor } from '@cucumber/cucumber';
import type { BrowserContext, Page } from '@playwright/test';

export class CustomWorld extends World {
  context!: BrowserContext;
  page!: Page;
  email = '';
}

setWorldConstructor(CustomWorld);
