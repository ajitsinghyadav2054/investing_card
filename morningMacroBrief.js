require("dotenv").config();
const cron = require("node-cron");
const { fetchAndCompute } = require("./helpers/fetchOhlc");
const { buildCard } = require("./helpers/buildCard");
const { sendCard } = require("./helpers/sendWebhook");

async function run() {
    console.log(`\n[${new Date().toISOString()}] ⏰ Morning Macro Brief starting...`);
    try {
        const data = await fetchAndCompute();
        console.log("📈 Price data computed:", data.map(d => `${d.code}: ${d.last} (${d.chgPct})`).join(" | "));
        const card = buildCard(data);
        await sendCard(card);
        console.log("✅ Morning Macro Brief sent to Teams successfully.");
    } catch (err) {
        console.error("❌ Error:", err?.response?.data ?? err.message);
    }
}

// ── Schedule ───────────────────────────────────────────────────────────────
// Fires every weekday (Mon–Fri) at 08:30 AM GMT.
// The { timezone: "Etc/GMT" } option keeps this pinned to GMT regardless of
// whatever timezone the Windows server is set to (IST, UTC, etc.)
cron.schedule("30 8 * * 1-5", run, { timezone: "Etc/GMT" });

console.log("⏰ Morning Macro Brief scheduler started.");
console.log("   Will fire at 08:30 AM GMT every weekday (Mon–Fri).");
console.log("   Server time now:", new Date().toISOString());

// ── Uncomment the line below to run immediately (for testing) ─────────────
// run();
