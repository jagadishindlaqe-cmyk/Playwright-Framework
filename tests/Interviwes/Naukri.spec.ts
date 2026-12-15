import {test, expect} from '@playwright/test';

test('verify able to upload resume in naukri', async({page})=>{

    await page.goto('https://www.naukri.com/');
    await page.locator('#login_Layer').click();
    await page.getByPlaceholder('Enter your active Email ID / Username').fill('jagadishindla.qe@gmail.com');
    await page.getByPlaceholder('Enter your password').fill('Jaggu@96v');
    await page.getByRole('button', { name: 'Login', exact: true }).click();
    await page.getByRole('button',{name:'Open profile menu'}).click();
    await page.getByText('View & Update Profile', { exact: true }).click();
    

    const filePath = 'C:\\Users\\Sowmya\\Desktop\\jagadish\\Playwright-Resume\\Jagadish_QA_Automation_14_12.pdf';
    // Upload the required resume
await page.getByLabel('Upload resume1').setInputFiles(filePath);

// Verify uploaded filename
await expect(
    page.getByText('Jagadish_QA_Automation_14_12.pdf')
).toBeVisible();
    // Screenshot after verification
    await page.screenshot({
        path: 'screenshots/naukri-success.png',
        fullPage: true
    });

});