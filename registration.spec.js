import { test, expect } from '@playwright/test';

test('TC01 - Verify homepage loads successfully', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await expect(page).toHaveTitle(/Demo Web Shop/);
});

test('TC02 - Register new user with valid data', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/register');
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('textbox', { name: 'First name:' }).click();
  await page.getByRole('textbox', { name: 'First name:' }).fill('Ali');
  await page.getByRole('textbox', { name: 'Last name:' }).click();
  await page.getByRole('textbox', { name: 'Last name:' }).fill('Khan');
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('Alikhan93345@gmail.com');
  await page.getByRole('textbox', { name: 'Password:', exact: true }).click();
  await page.getByRole('textbox', { name: 'Password:', exact: true }).fill('Ali9443');
  await page.getByRole('textbox', { name: 'Confirm password:' }).click();
  await page.getByRole('textbox', { name: 'Confirm password:' }).fill('Ali9443');
  await page.getByRole('button', { name: 'Register' }).click();

  const errorLocator = page.locator('text=The specified email already exists');
  const successLocator = page.locator('text=Your registration completed')
  
});

test('TC03 - Registration with invalid email', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/register');
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('textbox', { name: 'First name:' }).click();
  await page.getByRole('textbox', { name: 'First name:' }).fill('ali');
  await page.getByText('Gender: Male Female First').click();
  await page.getByRole('textbox', { name: 'Last name:' }).click();
  await page.getByRole('textbox', { name: 'Last name:' }).fill('khan');
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('fahad.com');
  await page.getByRole('textbox', { name: 'Password:', exact: true }).click();
  await page.getByRole('textbox', { name: 'Password:', exact: true }).fill('ali9443');
  await page.getByRole('textbox', { name: 'Confirm password:' }).click();
  await page.getByRole('textbox', { name: 'Confirm password:' }).fill('ali9443');
  await page.getByRole('button', { name: 'Register' }).click();
   await expect(page.locator('.field-validation-error')).toBeVisible();
});
