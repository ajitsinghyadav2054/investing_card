const { fetchAndCompute } = require("./helpers/fetchOhlc");
const { fetchDailyLevels } = require("./helpers/fetchDailyLevels");
const { fetchCalendarEvents } = require("./helpers/fetchCalendar");

async function printTodaysData() {
    console.log("Fetching today's data (without sending to Teams)...\n");

    try {
        const [macroData, levelsData, eventsData] = await Promise.all([
            fetchAndCompute(),
            fetchDailyLevels(),
            fetchCalendarEvents()
        ]);

        console.log("==========================================");
        console.log("1. MACRO OVERVIEW (CLOSE GAPS)");
        console.log("==========================================");
        console.table(macroData.map(d => ({
            Contract: d.label,
            Last: d.last,
            Chg: d.chg,
            "Chg %": d.chgPct,
            High: d.sessionH,
            Low: d.sessionL
        })));

        console.log("\n==========================================");
        console.log("2. PREVIOUS DAY KEY LEVELS");
        console.log("==========================================");
        console.table(levelsData.map(d => ({
            Contract: d.label,
            Close: d.close,
            Settlement: d.settlement,
            High: d.high,
            Low: d.low
        })));

        console.log("\n==========================================");
        console.log("3. TODAY'S ECONOMIC CALENDAR (US ★★★)");
        console.log("==========================================");
        if (eventsData.length === 0) {
            console.log("No high-impact US events for today.");
        } else {
            console.table(eventsData.map(d => ({
                "Time(UTC)": d.datetimeUtc,
                Cur: d.currency,
                Impact: d.impact,
                Event: d.eventName,
                Actual: d.actual || "—",
                Forecast: d.forecast || "—",
                Prev: d.previous || "—"
            })));
        }
    } catch (err) {
        console.error("Error fetching data:", err.message);
    }
}

printTodaysData();
