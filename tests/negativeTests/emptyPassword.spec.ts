import { test, expect } from "@playwright/test";
// Negative Test Case: Empty Password Field
test('Empty password field', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/');

    await page.click('text=Log in');

    await page.fill('#Email', 'test@test.com');
    await page.fill('#Password', ''); // Leave the password field empty

    await page.click('button:has-text("Log in")');

    await expect(page.getByText('Login was unsuccessful.')).toBeVisible();
});