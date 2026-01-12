import { test, expect } from '@playwright/test';

test('Acessando pagina do playright', async ({ page }) => {
  //actions
  await page.goto('https://playwright.dev/');
  //Locator
  const BottonGetStarted = page.getByText('Get started')
  //expects
  //await expect(page.getByText('Get started')).toBeVisible()
  await expect(BottonGetStarted).toBeVisible()
  await  (BottonGetStarted).click()
  await expect(page).toHaveURL('https://playwright.dev/docs/intro')

});

