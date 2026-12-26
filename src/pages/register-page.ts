import type { Locator, Page } from '@playwright/test';

export type Details = { name: string; email: string; gender: string; birthday: string; password: string; repeat: string };

export class RegisterPage {
  readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.submitButton = page.getByRole('button', { name: 'Create Account' });
  }

  async open() {
    await this.page.goto('http://localhost:5173/register');
  }

  async fill(details: Details) {
    await this.page.getByPlaceholder('John Doe').fill(details.name);
    await this.page.getByPlaceholder('you@example.com').fill(details.email);
    await this.page.getByLabel(details.gender, { exact: true }).check();
    await this.page.locator('input[type="date"]').fill(details.birthday);
    await this.page.getByPlaceholder('Create a strong password').fill(details.password);
    await this.page.getByPlaceholder('Re-enter your password').fill(details.repeat);
  }
}
