import { test, expect } from '@playwright/test';

test('Login test', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/');

    await page.click('text=Log in');

    await page.fill('#Email', 'test@test.com');
    await page.fill('#Password', '123456');

    await page.click('button:has-text("Log in")');

    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
});

