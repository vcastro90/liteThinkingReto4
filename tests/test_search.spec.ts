import test, { expect } from "@playwright/test";

test('Search product', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/');

    await page.fill('#small-searchterms', 'laptop');
    await page.getByRole('button', { name: 'Search' }).click();

    await expect(page).toHaveURL('https://demo.nopcommerce.com/search?q=laptop');

});