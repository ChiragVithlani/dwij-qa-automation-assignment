
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Verify slow user product loading', async ({ page }) => {

  const login = new LoginPage(page);

  await login.goto();

  await login.login('performance_glitch_user', 'secret_sauce');

  // Verify successful login
  await expect(page).toHaveURL(/inventory.html/);

  // Verify product list is visible
  await expect(page.locator('.inventory_item').first()).toBeVisible();

  // Verify all six products are loaded
  await expect(page.locator('.inventory_item')).toHaveCount(6);

});
