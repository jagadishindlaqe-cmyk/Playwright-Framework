import{test as base, expect,Page} from '@playwright/test';

type MyFixtures= {
    loginpage:Page;
};

export const test=base.extend<MyFixtures>({
    loginpage:async({page},use)=>{
        await page.goto('https://www.saucedemo.com/');
        await use(page);
    }
});