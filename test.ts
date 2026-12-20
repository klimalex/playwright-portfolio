import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ProductsClient } from '../api/ProductsClient';
import { AuthClient } from '../api/AuthClient';
import { PASSWORD, users } from '../test-data/users';

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  /** Inventory page already opened as standard_user */
  loggedIn: InventoryPage;
  products: ProductsClient;
  auth: AuthClient;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  loggedIn: async ({ loginPage, inventoryPage }, use) => {
    await loginPage.open();
    await loginPage.login(users.standard, PASSWORD);
    await inventoryPage.title.waitFor();
    await use(inventoryPage);
  },
  products: async ({ request }, use) => use(new ProductsClient(request)),
  auth: async ({ request }, use) => use(new AuthClient(request)),
});

export { expect } from '@playwright/test';
