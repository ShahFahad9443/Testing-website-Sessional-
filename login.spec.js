import { test, expect } from '@playwright/test';

test('TC04 - Login with valid credentials', async ({ page }) => {
 await page.goto('https://demowebshop.tricentis.com/login');
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('Alikhan93345@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Ali9443');
  await page.getByRole('button', { name: 'Log in' }).click();

   await expect(page.locator('text=Alikhan93345@gmail.com')).toBeVisible();
});

test('TC05 - Login with invalid password', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/login');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Email:' }).fill('Alikhan94432@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('haha');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('.validation-summary-errors')).toBeVisible();
});

test('TC06 - Login with empty fields', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/login');
  await page.getByRole('button', { name: 'Log in' }).click();
 ;
  await expect(page.locator('.validation-summary-errors')).toBeVisible();
});
