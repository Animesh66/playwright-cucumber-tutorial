import { World, setWorldConstructor } from '@cucumber/cucumber';
import type { APIRequestContext, APIResponse, BrowserContext, Page } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { ShopPage } from '../pages/shop-page';
import { RegisterPage } from '../pages/register-page';
import { CartPage } from '../pages/cart-page';
import { CheckoutPage } from '../pages/checkout-page';
import { ShopApi, type Session } from '../api/shop-api';

export class CustomWorld extends World {
  context!: BrowserContext;
  page!: Page;
  email = '';
  api!: APIRequestContext;
  response!: APIResponse;
  token = '';

  get loginPage() {
    return new LoginPage(this.page);
  }

  get shopPage() {
    return new ShopPage(this.page);
  }

  get registerPage() {
    return new RegisterPage(this.page);
  }

  get cartPage() {
    return new CartPage(this.page);
  }

  get checkoutPage() {
    return new CheckoutPage(this.page);
  }

  get shopApi() {
    return new ShopApi(this.api);
  }

  async useSession(session: Session) {
    await this.context.addInitScript((data) => {
      if (sessionStorage.getItem('ready')) return;
      sessionStorage.setItem('ready', 'yes');
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }, session);
  }
}

setWorldConstructor(CustomWorld);
