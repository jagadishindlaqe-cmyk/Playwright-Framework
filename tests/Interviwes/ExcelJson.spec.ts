
import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';

test('Read data from Excel', async ({ page }) => {

    // Read Excel file
    const filePath = path.join(__dirname, '../testdata/testdata.xlsx');

    const workbook = XLSX.readFile(filePath);

    // Get sheet
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];

    // Convert Excel data into JSON
    const data = XLSX.utils.sheet_to_json(worksheet);

    // Read first row
    const member = data[0] as any;

    console.log(member['Member ID']);
    console.log(member['Branch']);
    console.log(member['Sector']);

});


// import { test, expect } from '@playwright/test';
// import * as fs from 'fs';
// import path from 'path';

// test('Read data from JSON', async ({ page }) => {

//     // Read JSON file
//     const filePath = path.join(__dirname, '../testdata/testdata.json');

//     const jsonData = JSON.parse(
//         fs.readFileSync(filePath, 'utf-8')
//     );

//     // Access JSON values
//     const memberId = jsonData.memberId;
//     const branchName = jsonData.branchName;
//     const sectorNumber = jsonData.sectorNumber;

//     await page.goto('https://your-application-url.com');

//     // Enter JSON data into UI
//     await page.locator('#memberId').fill(memberId);
//     await page.locator('#branchName').fill(branchName);
//     await page.locator('#sectorNumber').fill(sectorNumber);
//     await page.getByRole('button', { name: 'Submit' }).click();

    


// });




