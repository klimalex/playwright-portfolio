import { test, expect } from '../../fixtures/test';
import { PASSWORD, users } from '../../test-data/users';

test.describe('Login', { tag: '@ui' }, () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('standard user logs in and sees the product list', { tag: '@smoke' }, async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standard, PASSWORD);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('locked out user gets a clear error', async ({ page, loginPage }) => {
    await loginPage.login(users.lockedOut, PASSWORD);

    await expect(loginPage.error).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/inventory/);
  });

  const invalidCases = [
    { name: 'empty username', username: '', password: PASSWORD, error: 'Epic sadface: Username is required' },
    { name: 'empty password', username: users.standard, password: '', error: 'Epic sadface: Password is required' },
    {
      name: 'wrong password',
      username: users.standard,
      password: 'wrong_password',
      error: 'Epic sadface: Username and password do not match any user in this service',
    },
  ];

  for (const c of invalidCases) {
    test(`shows validation error: ${c.name}`, async ({ loginPage }) => {
      await loginPage.login(c.username, c.password);
      await expect(loginPage.error).toHaveText(c.error);
    });
  }

  test('protected page redirects an anonymous user to login', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');

    await expect(loginPage.error).toContainText("You can only access '/inventory.html' when you are logged in.");
    await expect(loginPage.loginButton).toBeVisible();
  });
});
