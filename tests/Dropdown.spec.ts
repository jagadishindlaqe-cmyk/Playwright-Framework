import{test,expect} from '@playwright/test';
test('verify the page',async({page})=>{
    await page.goto("https://practice.expandtesting.com/autocomplete");
   await page.getByPlaceholder("Country name").fill('Ind');
   await page.getByText('India',{exact:true}).click();
   

});