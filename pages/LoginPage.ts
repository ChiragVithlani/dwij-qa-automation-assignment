
import { expect, Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
  await this.page.goto('/', {
    waitUntil: 'commit',
    timeout: 60000
  });

  await this.page.locator('#user-name').waitFor({
    state: 'visible',
    timeout: 60000
  });
}

  async login(username: string, password: string) {
    await this.page.getByPlaceholder('Username').fill(username);
    await this.page.getByPlaceholder('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  async verifyProductPage() {
    await expect(this.page).toHaveURL(/inventory.html/);
  }

  async verifyError(message: string) {
    await expect(this.page.locator('[data-test="error"]'))
      .toContainText(message);
  }
}
