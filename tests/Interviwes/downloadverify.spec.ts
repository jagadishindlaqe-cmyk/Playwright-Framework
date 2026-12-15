import{test, expect} from '@playwright/test';


test('verify downlaod the',async({page})=>{ 
    await page.goto('https://practice.expandtesting.com/download');
    const downloadPromise= page.waitForEvent('download');
    await page.getByTestId('1796792268631_test.txt').click();
    const download=await downloadPromise;
    console.log('file name:', download.suggestedFilename());
    await download.saveAs('downloads/1796792268631_test.txt');
   

});