import { expect, test } from "@playwright/test";
import { login } from '../utils/commands';
import { USERS } from '../utils/credentials';
test.describe('Buy test', () => {

    test('Buy with 1 product', async ({ page }) => {
        //variables
        const badge = page.locator("[data-test='shopping-cart-badge']");

        //tests steps
        await login(page, USERS.standard.user, USERS.standard.password);
        await page.locator("[data-test = 'inventory-item-sauce-labs-backpack-img']").click();
        await expect(page.getByAltText('Sauce Labs Backpack')).toBeVisible();
        await page.locator("#add-to-cart").click();
        await expect(badge).toHaveText('1');
        await page.locator("[data-test = 'shopping-cart-link']").click();
        await page.locator("#checkout").click();
        await page.locator("#first-name").fill('Guilherme');
        await page.locator("#last-name").fill('Barbosa');
        await page.locator("#postal-code").fill("06184030")
        await page.locator("#continue").click();
        await expect(page.locator(".cart_item")).toHaveCount(1);
        await expect(page.locator(".cart_item")).toHaveText(/Sauce Labs Backpack/);
        await expect(page.locator("[data-test = 'total-label']")).toHaveText("Total: $32.39");
        await page.locator('#finish').click();
        await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!");
    })
});

