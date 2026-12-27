
import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Verify checkout totals for two products', async ({ page }) => {

  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.login('standard_user', 'secret_sauce');

  await login.verifyProductPage();

  const price1 = await products.addProduct('Sauce Labs Backpack');
  const price2 = await products.addProduct('Sauce Labs Bike Light');

  await products.verifyCartBadge();
  await products.openCart();

  await checkout.checkout('Chirag', 'Vithlani', '380001');

  await checkout.verifyTotals(price1, price2);

});
