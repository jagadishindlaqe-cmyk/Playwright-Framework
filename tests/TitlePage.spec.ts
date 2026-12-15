import { test, expect } from '@playwright/test';

test('Verify page title', async ({ page }) => {

    await page.goto('https://www.nseindia.com/');

   // await expect(page).toHaveTitle('National Stock Exchange of India Ltd.');
   console.log("page title:", await page.title());

});