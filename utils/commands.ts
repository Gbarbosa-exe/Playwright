import { Page, expect } from '@playwright/test';
export async function login(
    page: Page,
    user: string,
    password: string
) {

    await page.goto('https://www.saucedemo.com/')
    await expect(await page.title()).toBe('Swag Labs')
    await page.locator("[id ='user-name']").fill(user)
    await page.locator("[id ='password']").fill(password)
    await expect(page.getByText('Login')).toBeVisible()
    await (page.getByText('Login')).click()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page.locator("[class ='title']")).toHaveText('Products')
}
