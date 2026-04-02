const cron = require("node-cron");
const { fetchCalendarEvents } = require("./helpers/fetchCalendar");
const { buildCalendarCard } = require("./helpers/buildCalendarCard");
const { buildCalendarAlertCard } = require("./helpers/buildCalendarAlertCard");
const { sendCard } = require("./helpers/sendWebhook");

// ── State ──────────────────────────────────────────────────────────────────
// Stores the last known Actual value for each event (keyed by datetimeUtc+eventName)
const knownActuals = {};
let pollingActive = false;
let pollingTimer = null;

// ── Helpers ────────────────────────────────────────────────────────────────
function eventKey(ev) {
    return `${ev.datetimeUtc}::${ev.eventName}`;
}

// ── Core Functions ─────────────────────────────────────────────────────────

/** Sends the morning preview card (forecast/previous, actuals will be blank) */
async function sendMorningPreview() {
    console.log("\n📋 Sending 08:30 AM morning calendar preview...");
    try {
        const events = await fetchCalendarEvents();
        const card = buildCalendarCard(events);
        await sendCard(card);

        // Seed knownActuals so we only alert on NEW actuals
        events.forEach(ev => {
            knownActuals[eventKey(ev)] = ev.actual || "";
        });

        console.log(`✅ Preview sent. Seeded ${Object.keys(knownActuals).length} event(s) into tracker.`);
    } catch (err) {
        console.error("❌ Failed to send morning preview:", err.message);
    }
}

/** 
 * Poll Investing.com every 2 minutes.
 * If any event has a NEW Actual value → send an immediate alert card.
 */
async function pollForActuals() {
    try {
        const events = await fetchCalendarEvents();

        for (const ev of events) {
            const key = eventKey(ev);
            const prevActual = knownActuals[key] ?? null;
            const newActual = ev.actual || "";

            // Fire if: there IS a new actual AND it's different from what we last saw
            if (newActual && newActual !== prevActual) {
                console.log(`\n🔔 NEW ACTUAL detected: [${ev.eventName}] Actual=${newActual} (was "${prevActual}")`);
                knownActuals[key] = newActual; // Update cache immediately

                // Send the punchy alert card
                const alertCard = buildCalendarAlertCard(ev);
                await sendCard(alertCard);
                console.log(`✅ Alert card sent for: ${ev.eventName}`);
            }
        }
    } catch (err) {
        console.error("⚠️  Poll error:", err.message);
    }
}

/** Starts polling every 2 minutes */
function startPolling() {
    if (pollingActive) return;
    pollingActive = true;
    console.log("\n🔁 Live polling started — checking every 5 minutes for Actual values...");

    // Fire once immediately, then every 5 minutes
    pollForActuals();
    pollingTimer = setInterval(pollForActuals, 5 * 60 * 1000); // 5 minutes
}

/** Stops polling */
function stopPolling() {
    if (!pollingActive) return;
    clearInterval(pollingTimer);
    pollingActive = false;
    console.log("\n🛑 Polling stopped for today.");
}

// ── Scheduling ─────────────────────────────────────────────────────────────

// 1️⃣  08:30 AM GMT Mon–Fri → Send morning preview card
cron.schedule("30 8 * * 1-5", () => {
    sendMorningPreview();
}, { timezone: "Etc/GMT" });

// 2️⃣  12:00 PM GMT Mon–Fri → Start live polling (most US data releases 13:30–20:00 GMT)
cron.schedule("0 12 * * 1-5", () => {
    // Re-seed the tracker from that morning's events before polling
    fetchCalendarEvents().then(events => {
        events.forEach(ev => {
            if (!(eventKey(ev) in knownActuals)) {
                knownActuals[eventKey(ev)] = ev.actual || "";
            }
        });
        startPolling();
    }).catch(console.error);
}, { timezone: "Etc/GMT" });

// 3️⃣  22:00 PM GMT Mon–Fri → Stop polling (US markets closed)
cron.schedule("0 22 * * 1-5", () => {
    stopPolling();
    // Clear actuals for the next day
    Object.keys(knownActuals).forEach(k => delete knownActuals[k]);
}, { timezone: "Etc/GMT" });

console.log("⏳ Calendar Brief ready:");
console.log("   📋 Preview card  → 08:30 AM GMT (Mon–Fri)");
console.log("   🔁 Live polling  → 12:00–22:00 GMT (Mon–Fri), every 5 min");
console.log("   ⚡ Alert cards   → Instantly when Actual value appears");
