import { test, expect } from "@playwright/test";
// Negative Test Case: Empty Email Field
test('Empty email field', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/');

    await page.click('text=Log in');

    await page.fill('#Email', ''); // Leave the email field empty
    await page.fill('#Password', '123456');

    await page.click('button:has-text("Log in")');

    await expect(page.getByText('Please enter your email')).toBeVisible();
});