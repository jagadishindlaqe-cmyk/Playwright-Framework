import{test,expect} from '@playwright/test';
test('verify makemytrip validation', async({page})=>{
      // Automatically handle popup whenever it appears
    await page.addLocatorHandler(
        page.locator('.commonModal__close'),
        async (closeButton) => {
            console.log('Popup detected! Closing popup...');
            await closeButton.click();
        }
    );
    await page.goto('https://www.makemytrip.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
});

    await page.locator('#fromCity').click();
  
    await page.locator('input[placeholder*="From"]').fill('Hyderabad, India');
    await page.getByText('Hyderabad, India', { exact: true }).last().click();
    await page.locator('#toCity').click();
    await page.locator('input[placeholder*="To"]').fill('Agra, India');
    await page.getByText('Agra, India', { exact: true }).last().click();
      // Screenshot after verification
    await page.screenshot({
        path: 'screenshots/makemytip-success.png',
        fullPage: true
    });



});