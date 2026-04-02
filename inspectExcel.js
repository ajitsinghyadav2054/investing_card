const XLSX = require("xlsx");

const files = [
    {
        label: "KC",
        path: "C:\\Users\\Ajit.yadav\\hertshtengroup.com\\Dinesh Chinnadurai - KC\\coffee_cert_aggregate.xlsx"
    },
    {
        label: "RC",
        path: "C:\\Users\\Ajit.yadav\\hertshtengroup.com\\Dinesh Chinnadurai - RC\\RC Daily and Monthly stocks.xlsx"
    },
    {
        label: "LCC",
        path: "C:\\Users\\Ajit.yadav\\hertshtengroup.com\\Dinesh Chinnadurai - Cocoa\\Stocks\\LDN cocoa\\aggregate_report.xlsx"
    },
    {
        label: "CC_BAGS",
        path: "C:\\Users\\Ajit.yadav\\hertshtengroup.com\\Dinesh Chinnadurai - Cocoa\\Stocks\\US cocoa\\Cocoa_Bags_Aggregate_final.xlsx"
    },
    {
        label: "CC_CASH",
        path: "C:\\Users\\Ajit.yadav\\hertshtengroup.com\\Dinesh Chinnadurai - Cocoa\\Stocks\\US cocoa\\Cocoa Certified stocks - Lots.xlsx"
    }
];

for (const f of files) {
    console.log(`\n============================`);
    console.log(`FILE: ${f.label} → ${f.path.split("\\").pop()}`);
    try {
        const wb = XLSX.readFile(f.path, { sheetStubs: true });
        console.log(`  Sheets: ${wb.SheetNames.join(" | ")}`);

        // Inspect first & last few rows of the first relevant sheet
        const sheetName = wb.SheetNames[0];
        const ws = wb.Sheets[sheetName];
        const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });

        console.log(`  Sheet: "${sheetName}" | Total rows: ${data.length}`);
        if (data[0]) console.log(`  Headers (row1): ${JSON.stringify(data[0]).slice(0, 200)}`);

        // Find last non-empty row
        let lastRow = data.length - 1;
        while (lastRow > 0 && (!data[lastRow] || data[lastRow].every(c => c === null || c === ""))) lastRow--;

        console.log(`  Last data row index: ${lastRow}`);
        console.log(`  Last row data: ${JSON.stringify(data[lastRow]).slice(0, 300)}`);
    } catch (e) {
        console.log(`  ERROR: ${e.message}`);
    }
}
