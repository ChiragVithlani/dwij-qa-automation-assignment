import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';

test('Verify products sorting by price low to high', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await loginPage.verifyProductPage();

  await productsPage.sortPriceLowToHigh();

  await productsPage.verifyPricesAscending();

});
