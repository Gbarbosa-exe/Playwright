import { expect, test } from "@playwright/test";

test("The user login whith success", async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await expect(await page.title()).toBe('Swag Labs')
    await page.locator("[id ='user-name']").fill('standard_user')
    await page.locator("[id ='password']").fill('secret_sauce')
    await expect(page.getByText('Login')).toBeVisible()
    await (page.getByText('Login')).click()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page.locator("[class ='title']")).toHaveText('Products')
})

test("The user inserts wrong credentials", async ({ page }) => {
    await page.goto('https://www.saucedemo.com/')
    await expect(await page.title()).toBe('Swag Labs')
    await page.locator("[id ='user-name']").fill('standard_user')
    await page.locator("[id ='password']").fill('secret_sauceww')
    await expect(page.getByText('Login')).toBeVisible()
    await (page.getByText('Login')).click()
    //   const errorMensage = await page.getByText(`Epic sadface: Username and password do not match any user in this service`)
    //     await expect (errorMensage).toBeVisible()
    await expect(page.getByText(`Epic sadface: Username and password do not match any user in this service`)).toBeVisible()
})

test.skip("all product names begin with Sauce Labs", async ({ page }) => {
    await test.step('login', async () => {

        await page.goto('https://www.saucedemo.com/')
        await expect(await page.title()).toBe('Swag Labs')
        await page.locator("[id ='user-name']").fill('standard_user')
        await page.locator("[id ='password']").fill('secret_sauce')
        await expect(page.getByText('Login')).toBeVisible()
        await (page.getByText('Login')).click()
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
        await expect(page.locator("[class ='title']")).toHaveText('Products')
    })
    await test.step('Product title verification', async () => {
        // await expect(page.locator('.inventory-item-name').allTextContents)
        const titleList = await page.locator('.inventory_item_name');
        const ProductList = await titleList.allTextContents();
        for (const item of ProductList) {
            await expect(item.slice(0, 10)).toBe('Sauce Labs')
        }
    })




})