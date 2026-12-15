import { test as base, expect, Page } from '@playwright/test';

type MyFixtures = {
    loginPage: Page;
};

export const test = base.extend<MyFixtures>({

    loginPage: async ({ page }, use) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');

        await use(page);
    }
});

export { expect };