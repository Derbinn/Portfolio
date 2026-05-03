import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

// All tests in this file start already logged in
// thanks to storageState from auth.setup.ts

test.describe('SauceDemo — E2E сценарии', () => {

  test('Full purchase flow: add product → place order', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const checkout = new CheckoutPage(page);

    await inventory.goto();

    // Add two products
    await inventory.addToCartByName('Sauce Labs Backpack');
    await inventory.addToCartByName('Sauce Labs Bike Light');

    // Check cart that have 2 items
    await expect(inventory.cartBadge).toHaveText('2');

    // Go to cart
    await inventory.goToCart();
    await expect(page).toHaveURL('/cart.html');

    // Placing an order
    await checkout.completeCheckout();

    // Checking for successful completion
    await expect(checkout.successHeader).toHaveText('Thank you for your order!');
    await expect(page).toHaveURL('/checkout-complete.html');
  });

  test('sorted by price: from cheap to expensive', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.goto();
    await inventory.sortBy('lohi');

    const prices = await inventory.getPrices();

    // Проверяем что каждая следующая цена >= предыдущей
    for (let i = 1; i < prices.length; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
    }
  });

  test('sorted by price: from expensive to cheap', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.goto();
    await inventory.sortBy('hilo');

    const prices = await inventory.getPrices();

    for (let i = 1; i < prices.length; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i - 1]);
    }
  });

  test('sorted by name: from A to Z', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.goto();
    await inventory.sortBy('az');

    const names = await inventory.getItemNames();
    const sorted = [...names].sort();

    expect(names).toEqual(sorted);
  });

  test('removing an item from the cart', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.goto();
    await inventory.addToCartByName('Sauce Labs Backpack');
    await expect(inventory.cartBadge).toHaveText('1');

    // The button changes to Remove after adding
    const removeButton = page
      .locator('.inventory_item')
      .filter({ hasText: 'Sauce Labs Backpack' })
      .locator('button');

    await expect(removeButton).toHaveText('Remove');
    await removeButton.click();

    // The basket badge should disappear
    await expect(inventory.cartBadge).not.toBeVisible();
  });

  test('negative scenario: a blocked user cannot log in', async ({ page }) => {
    // This test does NOT use storageState - it tests the login separately.
    await page.goto('/');

    await page.locator('[data-test="username"]').fill('locked_out_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText('Sorry, this user has been locked out');
  });

});
