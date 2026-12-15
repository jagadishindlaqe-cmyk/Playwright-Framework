
import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';

test('Submit Member Details using Excel Data', async ({ page }) => {

    // Step 1: Read Excel file
    const filePath = path.join(__dirname, '../testdata/testdata.xlsx');

    const workbook = XLSX.readFile(filePath);

    // Step 2: Get worksheet
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];

    // Step 3: Convert Excel data into JSON
    const data = XLSX.utils.sheet_to_json(worksheet);

    // Step 4: Get first row data
    const memberData: any = data[0];

    const memberId = String(memberData['Member ID']);
    const branchName = String(memberData['Branch Name']);
    const sectorNumber = String(memberData['Sector Number']);

    // Step 5: Navigate to application
    await page.goto('https://your-application-url.com');

    // Step 6: Enter Excel data into UI
    await page.locator('#memberId').fill(memberId);

    await page.locator('#branchName').fill(branchName);

    await page.locator('#sectorNumber').fill(sectorNumber);

    // Step 7: Click Submit button
    await page.getByRole('button', { name: 'Submit' }).click();

    // Step 8: Wait for API response
    await page.waitForResponse(response =>
        response.url().includes('/api/member') &&
        response.request().method() === 'POST' &&
        response.status() === 200
    );

    // Step 9: Verify success popup
    await expect(
        page.getByText('login as successfully', { exact: true })
    ).toBeVisible();

});
