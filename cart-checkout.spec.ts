import { test, expect } from '../../fixtures/test';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { customer } from '../../test-data/users';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';

test.describe('Cart and checkout', { tag: '@ui' }, () => {
  test('cart badge follows add and remove', async ({ loggedIn }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.addToCart(BIKE_LIGHT);
    await expect(loggedIn.cartBadge).toHaveText('2');

    await loggedIn.removeFromCart(BACKPACK);
    await expect(loggedIn.cartBadge).toHaveText('1');

    await loggedIn.removeFromCart(BIKE_LIGHT);
    await expect(loggedIn.cartBadge).toBeHidden();
  });

  test('cart keeps its items after a page reload', async ({ page, loggedIn, cartPage }) => {
    await loggedIn.addToCart(BACKPACK);
    await page.reload();
    await loggedIn.openCart();

    await expect(cartPage.itemNames).toHaveText([BACKPACK]);
  });

  test('user completes a purchase of two items', { tag: '@smoke' }, async ({ page, loggedIn, cartPage, checkoutPage }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.addToCart(BIKE_LIGHT);
    await loggedIn.openCart();
    await expect(cartPage.itemNames).toHaveText([BACKPACK, BIKE_LIGHT]);

    await cartPage.checkout();
    await checkoutPage.fillInformation(customer);

    await test.step('order summary adds up', async () => {
      await expect(checkoutPage.itemPrices).toHaveCount(2);
      const prices = (await checkoutPage.itemPrices.allInnerTexts()).map(CheckoutPage.amount);
      const subtotal = CheckoutPage.amount(await checkoutPage.subtotal.innerText());
      const tax = CheckoutPage.amount(await checkoutPage.tax.innerText());
      const total = CheckoutPage.amount(await checkoutPage.total.innerText());

      expect(subtotal).toBeCloseTo(prices.reduce((a, b) => a + b, 0), 2);
      expect(total).toBeCloseTo(subtotal + tax, 2);
    });

    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(page).toHaveURL(/checkout-complete\.html/);
  });

  test('checkout requires a postal code', async ({ loggedIn, cartPage, checkoutPage }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInformation({ ...customer, postalCode: '' });

    await expect(checkoutPage.error).toHaveText('Error: Postal Code is required');
  });
});
