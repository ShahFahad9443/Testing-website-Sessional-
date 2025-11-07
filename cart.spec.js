import { test, expect } from '@playwright/test';

test('TC07 - Browse product category', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Computers' }).first().click();
  await page.getByRole('link', { name: 'Picture for category Notebooks' }).click();

   await expect(
    page.getByRole('link', { name: 'Picture of 14.1-inch Laptop' })
  ).toBeVisible();
});

test('TC08 - Search for a product', async ({ page }) => {
 await page.goto('https://demowebshop.tricentis.com/');
  await page.locator('#small-searchterms').click();
  await page.locator('#small-searchterms').fill('laptop');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page.locator('.product-item')).toBeVisible();
});

test('TC09 - Add product to cart', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('button', { name: 'Add to cart' }).nth(2).click();
  await page.locator('#add-to-cart-button-72').click();
  await expect(page.locator('p.content')).toContainText('The product has been added to your shopping cart');
});

test('TC10 - Verify cart contents', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('button', { name: 'Add to cart' }).nth(4).click();
  await page.locator('#add-to-cart-button-74').click();
  await page.getByRole('link', { name: 'Shopping cart (1)' }).click();
  await expect(page.locator('.cart-item-row')).toBeVisible();
});

test('TC11 - Update quantity in cart', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('button', { name: 'Add to cart' }).nth(1).click();
  await expect(page.getByRole('link', { name: 'Shopping cart (1)' })).toBeVisible();
  await page.getByRole('link', { name: 'Shopping cart (1)' }).click();
  const quantityInput = page.locator('input[name^="itemquantity"]');
  await expect(quantityInput).toBeVisible();
  await quantityInput.fill('4');
  await page.getByRole('button', { name: 'Update shopping cart' }).click();
  await expect(page.getByRole('link', { name: 'Shopping cart (4)' })).toBeVisible();
});


test('TC12 - Remove item from cart', async ({ page }) => {
 await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('button', { name: 'Add to cart' }).nth(2).click();
  await page.locator('#add-to-cart-button-72').click();
  await page.getByRole('link', { name: 'Shopping cart (1)' }).click();
  await page.locator('input[name="removefromcart"]').check();
  await page.getByRole('button', { name: 'Update shopping cart' }).click();
  await expect(page.locator('.order-summary-content')).toContainText('Your Shopping Cart is empty!');

});
