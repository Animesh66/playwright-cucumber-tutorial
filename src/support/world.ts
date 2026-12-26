import { World, setWorldConstructor } from '@cucumber/cucumber';
import type { BrowserContext, Page } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { ShopPage } from '../pages/shop-page';
import { RegisterPage } from '../pages/register-page';

export class CustomWorld extends World {
  context!: BrowserContext;
  page!: Page;
  email = '';

  get loginPage() {
    return new LoginPage(this.page);
  }

  get shopPage() {
    return new ShopPage(this.page);
  }

  get registerPage() {
    return new RegisterPage(this.page);
  }
}

setWorldConstructor(CustomWorld);
