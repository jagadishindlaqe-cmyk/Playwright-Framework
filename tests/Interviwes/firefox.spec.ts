
import { test, firefox } from '@playwright/test';

test('Check MakeMyTrip in Playwright Firefox', async () => {

    const browser = await firefox.launch({
        headless: false
    });

    const page = await browser.newPage();

    try {
        await page.goto('https://www.google.com/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        console.log('Google opened successfully');

        await page.goto('https://www.makemytrip.com/', {
            waitUntil: 'commit',
            timeout: 60000
        });

        console.log('MakeMyTrip navigation successful');
        console.log('Title:', await page.title());

        await page.waitForTimeout(10000);

    } catch (error) {
        console.log('Error:', error);
    }

    await browser.close();
});
