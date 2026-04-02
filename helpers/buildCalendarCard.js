/**
 * Builds a Teams Adaptive Card matching the "Today's Economic Calendar" design.
 * Columns: Datetime(UTC) | Currency | Impact | Event | Actual | Forecast | Previous
 * @param {Array} events — output from fetchCalendarEvents()
 * @returns {Object} Adaptive Card JSON object
 */
function buildCalendarCard(events) {
    const now = new Date();
    const yyyy = now.getUTCFullYear();
    const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(now.getUTCDate()).padStart(2, "0");
    const todayLabel = `${yyyy}-${mm}-${dd}`;

    // Column widths — Event column gets the most space
    const colWidths = ["2", "1", "1", "3", "1", "1", "1"];

    const createRow = (cells, isHeader = false) => ({
        type: "ColumnSet",
        spacing: "Small",
        columns: cells.map((cellObj, index) => ({
            type: "Column",
            width: colWidths[index],
            items: [{
                type: "TextBlock",
                text: isHeader ? cellObj : String(cellObj.text),
                weight: isHeader ? "Bolder" : (cellObj.weight || "Default"),
                color: isHeader ? "Default" : (cellObj.color || "Default"),
                size: "Small",
                // Left-align datetime and event; right-align numeric columns
                horizontalAlignment: (index === 3 || index === 0) ? "Left" : "Center"
            }]
        }))
    });

    // Header row
    const headerRow = createRow(
        ["Datetime(UTC)", "Currency", "Impact", "Event", "Actual", "Forecast", "Previous"],
        true
    );
    headerRow.separator = true;

    let bodyRows = [];

    if (events.length === 0) {
        bodyRows = [{
            type: "TextBlock",
            text: "✅ No high-impact US events scheduled for today.",
            isSubtle: true, spacing: "Small", separator: true
        }];
    } else {
        bodyRows = events.map((ev, i) => {
            // Color-code Actual vs Forecast: green if actual >= forecast, red if lower
            let actualColor = "Default";
            const aNum = parseFloat(String(ev.actual).replace(/[^0-9.-]/g, ""));
            const fNum = parseFloat(String(ev.forecast).replace(/[^0-9.-]/g, ""));
            if (!isNaN(aNum) && !isNaN(fNum) && ev.actual !== "—") {
                actualColor = aNum >= fNum ? "Good" : "Attention";
            }

            const row = createRow([
                { text: ev.datetimeUtc },
                { text: ev.currency },
                { text: ev.impact },
                { text: ev.eventName, weight: "Bolder" },
                { text: ev.actual, color: actualColor },
                { text: ev.forecast },
                { text: ev.previous }
            ], false);

            if (i === 0) row.separator = true; // Line under header
            return row;
        });
    }

    return {
        type: "AdaptiveCard",
        version: "1.2",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        body: [
            // ── Title ────────────────────────────────────────────────────────
            {
                type: "TextBlock",
                text: `📅 Today's Economic Calendar (${todayLabel})`,
                size: "Large", weight: "Bolder"
            },
            {
                type: "TextBlock",
                text: "HIGH IMPACT ★★★ — UNITED STATES (USD)",
                size: "Small", isSubtle: true, weight: "Bolder",
                spacing: "Small", separator: true
            },
            // ── Table ────────────────────────────────────────────────────────
            headerRow,
            ...bodyRows,
            // ── Footer ───────────────────────────────────────────────────────
            {
                type: "TextBlock",
                text: "Source: Investing.com  |  All times in UTC/GMT",
                size: "Default", isSubtle: true, spacing: "Small", separator: true
            }
        ]
    };
}

module.exports = { buildCalendarCard };
