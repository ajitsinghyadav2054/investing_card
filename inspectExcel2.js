const XLSX = require("xlsx");

// RC - check the "ICE EU Robusta stocks Daily" sheet
console.log("=== RC: ICE EU Robusta stocks Daily ===");
const rcWb = XLSX.readFile("C:\\Users\\Ajit.yadav\\hertshtengroup.com\\Dinesh Chinnadurai - RC\\RC Daily and Monthly stocks.xlsx");
const rcWs = rcWb.Sheets["ICE EU Robusta stocks Daily"];
const rcData = XLSX.utils.sheet_to_json(rcWs, { header: 1, defval: null });
console.log(`Total rows: ${rcData.length}`);
// Print rows 10-12 (headers area based on screenshot)
for (let i = 8; i <= 13; i++) {
    if (rcData[i]) console.log(`Row ${i + 1}:`, JSON.stringify(rcData[i]).slice(0, 300));
}
let rcLast = rcData.length - 1;
while (rcLast > 0 && (!rcData[rcLast] || rcData[rcLast].every(c => c === null || c === ""))) rcLast--;
console.log(`Last data row ${rcLast + 1}:`, JSON.stringify(rcData[rcLast]).slice(0, 400));

// CC Cash Prices sheet
console.log("\n=== CC: Cash Prices sheet ===");
const ccWb = XLSX.readFile("C:\\Users\\Ajit.yadav\\hertshtengroup.com\\Dinesh Chinnadurai - Cocoa\\Stocks\\US cocoa\\Cocoa Certified stocks - Lots.xlsx");
const ccWs = ccWb.Sheets["Cash Prices"];
const ccData = XLSX.utils.sheet_to_json(ccWs, { header: 1, defval: null });
console.log(`Total rows: ${ccData.length}`);
// Print first 10 rows to find headers
for (let i = 0; i <= 10; i++) {
    if (ccData[i]) console.log(`Row ${i + 1}:`, JSON.stringify(ccData[i]).slice(0, 300));
}
let ccLast = ccData.length - 1;
while (ccLast > 0 && (!ccData[ccLast] || ccData[ccLast].every(c => c === null || c === ""))) ccLast--;
console.log(`Last data row ${ccLast + 1}:`, JSON.stringify(ccData[ccLast]).slice(0, 400));

// CC BAGS - Daily_Changes sheet
console.log("\n=== CC_BAGS: Daily_Changes sheet ===");
const bagsWb = XLSX.readFile("C:\\Users\\Ajit.yadav\\hertshtengroup.com\\Dinesh Chinnadurai - Cocoa\\Stocks\\US cocoa\\Cocoa_Bags_Aggregate_final.xlsx");
const bagsWs = bagsWb.Sheets["Daily_Changes"];
const bagsData = XLSX.utils.sheet_to_json(bagsWs, { header: 1, defval: null });
console.log(`Total rows: ${bagsData.length}`);
console.log(`Header row:`, JSON.stringify(bagsData[0]).slice(0, 300));
let bagsLast = bagsData.length - 1;
while (bagsLast > 0 && (!bagsData[bagsLast] || bagsData[bagsLast].every(c => c === null || c === ""))) bagsLast--;
console.log(`Last data row ${bagsLast + 1}:`, JSON.stringify(bagsData[bagsLast]).slice(0, 400));
