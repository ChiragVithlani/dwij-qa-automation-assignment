
import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../data/users';

test.describe('SauceDemo Login Tests', () => {

  for (const user of users) {

    test(`Login test - ${user.username} - ${user.expected}`, async ({ page }) => {

      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login(user.username, user.password);

      if (user.expected === 'success') {
        await loginPage.verifyProductPage();
      }

      else if (user.expected === 'locked') {
        await loginPage.verifyError('locked out');
      }

      else {
        await loginPage.verifyError('do not match');
      }

    });
  }
});
