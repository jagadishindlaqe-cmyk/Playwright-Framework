import {test, expect} from '@playwright/test';

test.skip('verify user able to select the dropdown of Price (high to low)', async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByRole('button',{name: 'Login'}).click();
    const drodown = page.getByLabel('Sort products');
    drodown.click();
    await drodown.selectOption({value:'az'})
    // Verify selected option
await expect(drodown).toHaveValue('az');

});

test('verify user able to select the dropdown values based on the select', async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByRole('button',{name: 'Login'}).click();
   const drodown = page.getByLabel('Sort products');
   await drodown.click();
   const sortoptions= {
     'Name (A to Z)': 'az',
    'Name (Z to A)': 'za',
    'Price (low to high)': 'lohi',
    'Price (high to low)': 'hilo'
   };
  
const selectoptions= 'Name (A to Z)';
await drodown.selectOption(sortoptions[selectoptions]);
await expect(drodown).toHaveValue(sortoptions[selectoptions]);
console.log('print that option:', selectoptions);

   await page.screenshot({
        path: 'screenshots/dropdownselect-success.png',
        fullPage: true

       

});

});
