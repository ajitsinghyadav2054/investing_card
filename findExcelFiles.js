const path = require("path");
const fs = require("fs");
const os = require("os");

// Search OneDrive-known base paths on this machine
const basePaths = [
    path.join(os.homedir(), "OneDrive - hertshtengroup.com"),
    path.join(os.homedir(), "OneDrive"),
    "C:\\Users\\Ajit.yadav\\OneDrive - hertshtengroup.com",
    "C:\\Users\\Dinesh.Chinnadurai\\OneDrive - hertshtengroup.com",
];

const targets = [
    "coffee_cert_aggregate.xlsx",
    "RC Daily and Monthly stocks",
    "aggregate_report.xlsx",
    "Cocoa Certified stocks - Lots.xlsx",
    "Cocoa_Bags_Aggregate_final.xlsx"
];

function searchDir(dir, depth = 0) {
    if (depth > 6) return;
    let entries;
    try { entries = fs.readdirSync(dir); } catch { return; }
    for (const entry of entries) {
        const fullPath = path.join(dir, entry);
        for (const target of targets) {
            if (entry.toLowerCase().includes(target.toLowerCase())) {
                console.log("FOUND:", fullPath);
            }
        }
        try {
            if (fs.statSync(fullPath).isDirectory()) searchDir(fullPath, depth + 1);
        } catch { }
    }
}

for (const base of basePaths) {
    if (fs.existsSync(base)) {
        console.log("Searching:", base);
        searchDir(base);
    } else {
        console.log("Not found:", base);
    }
}
console.log("Search complete.");
