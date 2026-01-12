import { expect, test } from "@playwright/test";
import { login } from '../utils/commands';
import { USERS } from '../utils/credentials';
test.describe('Sale test', () => {

    test('First sale', async ({ page }) => {
        await login(page, USERS.standard.user, USERS.standard.password);
        await page.locator("[data-test = 'inventory-item-sauce-labs-backpack-img']").click();
        // await expect(page.getByAltText('Sauce Labs Backpack')).toBeVisible();
        // await page.locator("[.add-to-cart]").click();
        // await expect(page.getByAltText("[data-test = shopping-cart-badge']")).toBeVisible();
        // await page.locator("data-test = 'shopping-cart-link'").click();
        
    })


});

