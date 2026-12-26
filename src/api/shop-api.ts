import type { APIRequestContext } from '@playwright/test';
import type { Details } from '../pages/register-page';

export type Session = { token: string; user: { name: string; email: string } };

export class ShopApi {
  constructor(private readonly api: APIRequestContext) {}

  async login(email: string, password: string): Promise<Session> {
    const response = await this.api.post('auth/login', { data: { email, password } });
    if (!response.ok()) throw new Error(`API login failed: ${response.status()} ${await response.text()}`);
    return response.json();
  }

  async register(customer: Details): Promise<Session> {
    const response = await this.api.post('auth/register', { data: { ...customer, gender: customer.gender.toLowerCase(), dateOfBirth: customer.birthday } });
    if (!response.ok()) throw new Error(`API register failed: ${response.status()} ${await response.text()}`);
    return this.login(customer.email, customer.password);
  }

  async createOrder(token: string, order: { productName: string; quantity: number; total: number }) {
    const { productName, quantity, total } = order;
    const items = [{ productId: 'test', productName, quantity, productPrice: total / quantity }];
    const response = await this.api.post('orders', {
      headers: { Authorization: `Bearer ${token}` },
      data: { items, total, paymentMethod: 'VISA' },
    });
    if (!response.ok()) throw new Error(`API order failed: ${response.status()} ${await response.text()}`);
  }
}
