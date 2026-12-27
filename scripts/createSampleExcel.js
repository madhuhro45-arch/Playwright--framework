// createSampleExcel.js
// Creates a SAMPLE "Obsqura Testing.xlsx" so that readExcel.js can be tried.
// Replace it with your real course file before you submit.
const ExcelJS = require('exceljs');
const path = require('path');

async function createSample() {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Sheet1');
  sheet.addRow(['Test Case ID', 'Test Case Name', 'Input', 'Expected Result']);
  sheet.addRow(['TC001', 'Valid Login', 'test@qabrains.com', 'Login successful']);
  sheet.addRow(['TC002', 'Invalid Login', 'wrong@qabrains.com', 'Error message']);
  sheet.addRow(['TC003', 'Empty Email', '', 'Validation message']);
  const out = path.join(__dirname, '..', 'testdata', 'Obsqura Testing.xlsx');
  await workbook.xlsx.writeFile(out);
  console.log('Sample file created:', out);
}
createSample();
