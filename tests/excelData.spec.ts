
import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';

// Define Excel row structure
interface ExcelRow {
    'Member ID': string;
    'Branch Name': string;
    'Comments': string;
}

test('Read data from Excel', async ({ page }) => {

    // Read Excel file
    const filePath = path.join(__dirname, '../testdata/testdata.xlsx');

    const workbook = XLSX.readFile(filePath);

    // Get first sheet
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];

    // Convert Excel data into JSON
    const excelData = XLSX.utils.sheet_to_json<ExcelRow>(worksheet);

    console.log(excelData);

    // Read each row
    for (const data of excelData) {

        console.log('Member ID:', data['Member ID']);
        console.log('Branch Name:', data['Branch Name']);
        console.log('Comments:', data['Comments']);

    }

});
