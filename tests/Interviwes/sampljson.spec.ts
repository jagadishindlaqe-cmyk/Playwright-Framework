import{test, expect} from '@playwright/test';

import * as fs from 'fs';
import path from 'path';

test('verify the able to read the data from JSON', async({page})=>{
    const filepath= path.join(__dirname, '../testdata/sample.json');
     const datafile=JSON.parse(fs.readFileSync(filepath,'utf-8'));
     const username= datafile.Username;
     const password= datafile.Password;
     await page.goto('https://practicetestautomation.com/practice-test-login/');
     await page.locator('#username').fill(username);
     await page.locator('#password').fill(password);
     //await page.getByRole('button',{name:'Submit'});
      await page.getByRole('button', { name: 'Submit' }).click();
           // Validate successful login
    await expect(page.locator('.post-title')).toHaveText('Logged In Successfully');
      // Screenshot after verification
    await page.screenshot({
        path: 'screenshots/Practice-success.png',
        fullPage: true

       

});
});


test('verify the able to read the data from JSON for Swag labs', async({page})=>{
    const filepath= path.join(__dirname, '../testdata/sample.json');
     const datafile=JSON.parse(fs.readFileSync(filepath,'utf-8'));
     const username1= datafile.Username1;
     const password1= datafile.Password2;
     await page.goto('https://www.saucedemo.com/');
     await page.locator('#user-name').fill(username1);
     await page.locator('#password').fill(password1);
     //await page.getByRole('button',{name:'Submit'});
      await page.getByRole('button', { name: 'Login' }).click();
           // Validate successful login
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
      // Screenshot after verification
    await page.screenshot({
        path: 'screenshots/swaglabs-success.png',
        fullPage: true

       

});
});