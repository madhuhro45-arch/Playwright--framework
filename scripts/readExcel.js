// readExcel.js
// Part Assignment 5 - Task 4: Reading Test Data from Excel Using ExcelJS
//
// Run:  node scripts/readExcel.js
// Or with your own file path:
//       node scripts/readExcel.js "C:\path\to\Obsqura Testing.xlsx"
const ExcelJS = require('exceljs');
const path = require('path');

// Default file path (change it or pass the path as an argument)
const filePath = process.argv[2] || path.join(__dirname, '..', 'testdata', 'Obsqura Testing.xlsx');

async function readExcelFile() {
  // 1. Create a new workbook
  const workbook = new ExcelJS.Workbook();

  // 2. Read the Excel file
  await workbook.xlsx.readFile(filePath);

  // 3. Access the worksheet named "Sheet1"
  const worksheet = workbook.getWorksheet('Sheet1');
  if (!worksheet) {
    throw new Error('Worksheet "Sheet1" was not found in ' + filePath);
  }

  console.log(`File: ${filePath}`);
  console.log(`Worksheet: ${worksheet.name} (${worksheet.rowCount} rows)`);
  console.log('----------------------------------------');

  // 4. Loop through every row, then every cell in the row
  worksheet.eachRow((row, rowNumber) => {
    console.log(`Row ${rowNumber}:`);
    row.eachCell((cell, colNumber) => {
      // cell.text gives the displayed value, even for formulas and rich text
      console.log(`  Column ${colNumber} (${cell.address}): ${cell.text}`);
    });
  });
}

readExcelFile().catch((error) => {
  console.error('Could not read the Excel file:', error.message);
  process.exit(1);
});
