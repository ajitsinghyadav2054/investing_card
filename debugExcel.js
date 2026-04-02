const XLSX = require("xlsx");

// Debug RC more carefully
const wb = XLSX.readFile("C:\\Users\\Ajit.yadav\\hertshtengroup.com\\Dinesh Chinnadurai - RC\\RC Daily and Monthly stocks.xlsx");
const ws = wb.Sheets["ICE EU Robusta stocks Daily"];
const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });

// Find Timestamp header row
let headerRowIdx = -1;
for (let i = 0; i < 20; i++) {
    if (data[i] && data[i].some(c => c === "Timestamp")) { headerRowIdx = i; break; }
}
console.log("Header row index:", headerRowIdx);
const headers = data[headerRowIdx] || [];
const tsIdx = headers.findIndex(h => h === "Timestamp");
console.log("Timestamp col:", tsIdx);
// Print headers around the RC-TOT area
console.log("Headers slice [-10]:", headers.slice(-15));

// Find rows with valid timestamps after header
let rows = [];
for (let i = headerRowIdx + 1; i < data.length; i++) {
    const row = data[i];
    if (row && row[tsIdx] && typeof row[tsIdx] === "number" && row[tsIdx] > 40000) {
        rows.push({ idx: i, ts: row[tsIdx], tail: row.slice(-5) });
    }
}
console.log(`Found ${rows.length} valid data rows`);
if (rows.length > 0) {
    console.log("First row:", rows[0]);
    console.log("Last row:", rows[rows.length - 1]);
}

// Debug CC Bags - find "Total Bags" column header variant
const wb2 = XLSX.readFile("C:\\Users\\Ajit.yadav\\hertshtengroup.com\\Dinesh Chinnadurai - Cocoa\\Stocks\\US cocoa\\Cocoa_Bags_Aggregate_final.xlsx");
const ws2 = wb2.Sheets["Daily_Changes"];
const data2 = XLSX.utils.sheet_to_json(ws2, { header: 1, defval: null });
const hdrs2 = data2[0];
console.log("\nCC_BAGS last 5 headers:", hdrs2.slice(-5));
// Find last row with non-zero data
let lastNonZero = -1;
for (let i = data2.length - 1; i >= 1; i--) {
    if (data2[i] && data2[i].some(c => c !== null && c !== 0 && c !== "")) {
        lastNonZero = i; break;
    }
}
console.log("CC_BAGS last non-zero row idx:", lastNonZero);
console.log("CC_BAGS last non-zero row:", JSON.stringify(data2[lastNonZero]).slice(0, 300));

// Debug LCC - last few rows with nonzero daily_total_delta
const wb3 = XLSX.readFile("C:\\Users\\Ajit.yadav\\hertshtengroup.com\\Dinesh Chinnadurai - Cocoa\\Stocks\\LDN cocoa\\aggregate_report.xlsx");
const ws3 = wb3.Sheets["Data"];
const data3 = XLSX.utils.sheet_to_json(ws3, { header: 1, defval: null });
const hdrs3 = data3[0];
const dtdIdx = hdrs3.findIndex(h => h && String(h).startsWith("daily_total"));
console.log("\nLCC daily_total col idx:", dtdIdx, "→ header:", hdrs3[dtdIdx]);
// Show last 5 nonzero rows
let shown = 0;
for (let i = data3.length - 1; i >= 1 && shown < 5; i--) {
    if (data3[i] && data3[i][dtdIdx] !== null && data3[i][dtdIdx] !== 0) {
        console.log(`LCC row ${i}: date=${data3[i][0]}, daily_total_delta=${data3[i][dtdIdx]}`);
        shown++;
    }
}
