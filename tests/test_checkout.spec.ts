import test, { expect } from "@playwright/test";

test('Checkout navigation', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/');

    await page.getByRole('button', { name: 'Computers' }).click();
    await page.getByRole('link', { name: 'Desktops' }).nth(1).click();
    await page.getByRole('link', { name: 'Picture of Build your own' }).click();
    await page.getByLabel('Processor').selectOption('1');
    await page.getByLabel('RAM').selectOption('3');
    await page.getByRole('radio', { name: '320 GB' }).check();
    await page.getByRole('radio', { name: 'Vista Home' }).check();
    await page.waitForTimeout(1000);
    await page.click('#add-to-cart-button-1');
    await expect(page.locator('#bar-notification')).toBeVisible();
    await page.locator('#bar-notification .close').click();
    await expect(page.getByRole('link', { name: 'Shopping cart (1)' })).toBeVisible();
    //go to cart
    await page.click('.cart-label');
    await expect(page).toHaveURL(/cart/);
    //checkout
    await page.getByRole('checkbox', { name: 'I agree with the terms of' }).check();
    await page.getByRole('button', { name: 'Checkout' }).click();

    //login
    await page.fill('#Email', 'test@test.com');
    await page.fill('#Password', '123456');
    await page.getByRole('button', { name: 'Log in' }).click();
    await page.getByRole('checkbox', { name: 'I agree with the terms of' }).check();
    await page.getByRole('button', { name: 'Checkout' }).click();
    //shipping
    await page.getByLabel('State / province:').selectOption('1803');
    await page.getByRole('textbox', { name: 'City:' }).fill('doral');
    await page.getByRole('textbox', { name: 'Address 1:' }).fill('8312 NW 25th st');
    await page.getByRole('textbox', { name: 'Zip / postal code:' }).fill('33125');
    await page.getByRole('textbox', { name: 'Phone number:' }).fill('3053331111');
    await page.getByLabel('State / province:').selectOption('1803');
    await page.getByLabel('Country:').selectOption('237');
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForTimeout(300);
    //payment
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: 'Confirm' }).click();

    await expect(page.getByText('Your order has been successfully processed!')).toBeVisible();
});