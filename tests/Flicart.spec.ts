import { test, expect } from '@playwright/test';

test('Print all matching iPhones', async ({ page }) => {

    await page.goto('https://www.flipkart.com/search?q=iphones');

    // Identify all 5 matching elements
    const iphones = page.locator(
        "xpath=//*[contains(text(),'Apple iPhone 15')]"
    );

    // Get the total number of matching elements
    const count = await iphones.count();

    console.log("Total matching iPhones:", count);

    // Print all matching elements
    for (let i = 0; i < count; i++) {

        const iphoneName = await iphones.nth(i).innerText();

        console.log(iphoneName);
    }
});