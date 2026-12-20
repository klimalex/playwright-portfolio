import { test, expect } from '../../fixtures/test';

test.describe('Product list', { tag: '@ui' }, () => {
  test('sorts by price low to high', async ({ loggedIn }) => {
    await loggedIn.sortBy('lohi');

    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorts by price high to low', async ({ loggedIn }) => {
    await loggedIn.sortBy('hilo');

    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('sorts by name Z to A', async ({ loggedIn }) => {
    await loggedIn.sortBy('za');

    const names = await loggedIn.itemNames.allInnerTexts();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('every product has a name, a price and an image', async ({ loggedIn }) => {
    for (const item of await loggedIn.items.all()) {
      await expect(item.getByTestId('inventory-item-name')).not.toBeEmpty();
      await expect(item.getByTestId('inventory-item-price')).toHaveText(/^\$\d+\.\d{2}$/);
      await expect(item.locator('img')).toHaveAttribute('src', /\.jpg$/);
    }
  });
});
