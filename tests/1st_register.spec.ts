import { test, expect } from '@playwright/test';

test('Register test', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/');

    await page.click('text=Register');

    await page.fill('#FirstName', 'John');
    await page.fill('#LastName', 'Doe');
    await page.fill('#Email', 'test@test.com');
    await page.fill('#Password', '123456');
    await page.fill('#ConfirmPassword', '123456');
    await page.getByRole('button', { name: 'Register' }).click();

    await expect(page.getByText('Your registration completed')).toBeVisible();
});