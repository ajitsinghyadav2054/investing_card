const cron = require("node-cron");
const { fetchDailyLevels } = require("./helpers/fetchDailyLevels");
const { buildDailyLevelsCard } = require("./helpers/buildDailyLevelsCard");
const { sendCard } = require("./helpers/sendWebhook");

// Master function to execute the flow
async function runDailyLevels() {
    try {
        console.log("🚀 Starting Daily Market Key Levels flow...");

        // 1. Fetch from OHLC and Daily Market Data
        const data = await fetchDailyLevels();

        if (!data || data.length === 0) {
            throw new Error("No daily level data retrieved.");
        }

        // 2. Build the Adaptive Card layout
        console.log("🎨 Building Adaptive Card...");
        const card = buildDailyLevelsCard(data);

        // 3. Send via the existing Power Automate Teams webhook
        await sendCard(card);

        console.log("🎉 Run complete.");
    } catch (error) {
        console.error("❌ ERROR running the macro brief:", error?.response?.data || error.message);
    }
}

// ⏰ Schedule to run daily at 08:30 AM GMT, Monday to Friday
console.log("⏳ Scheduled Daily Key Levels Card for 08:30 AM GMT (Mon-Fri). Waiting...");

cron.schedule("30 8 * * 1-5", () => {
    console.log(`\n⏰ [${new Date().toISOString()}] Running Scheduled Daily Levels Card...`);
    runDailyLevels();
}, {
    timezone: "Etc/GMT"
});
