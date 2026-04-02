require("dotenv").config();
const fs = require("fs");
const { fetchWordData } = require("./helpers/fetchWordData");
const { buildWordDocBase64 } = require("./helpers/buildWordDoc");

async function runTest() {
    try {
        // 1. Fetch exactly the 2-day historical slices from Hertshten Daily Market Data API
        const dataObj = await fetchWordData();

        // 2. Build the programmatic DOCX document
        const base64Str = await buildWordDocBase64(dataObj);

        // 3. For testing purposes, write it to a local file instead of sending to Teams
        const binaryBuffer = Buffer.from(base64Str, "base64");
        fs.writeFileSync("test_report_v3.docx", binaryBuffer);

        console.log("✅ test_report_v3.docx successfully written to your folder. Double-click it to open in Word.");

    } catch (err) {
        console.error("Test failed:", err);
    }
}

runTest();
