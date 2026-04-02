/**
 * Builds a small, punchy "Economic Data Released!" alert card.
 * Sent the moment an Actual value appears on Investing.com.
 * @param {Object} event — single event object from fetchCalendarEvents()
 */
function buildCalendarAlertCard(event) {
    // Color based on actual vs forecast
    let actualColor = "Default";
    const aNum = parseFloat(String(event.actual).replace(/[^0-9.-]/g, ""));
    const fNum = parseFloat(String(event.forecast).replace(/[^0-9.-]/g, ""));
    const hasBeat = !isNaN(aNum) && !isNaN(fNum) && aNum >= fNum;
    const hasMissed = !isNaN(aNum) && !isNaN(fNum) && aNum < fNum;
    if (hasBeat) actualColor = "Good";
    if (hasMissed) actualColor = "Attention";

    const resultLabel = hasBeat ? "✅ Beat Forecast" : hasMissed ? "❌ Missed Forecast" : "📊 Data Released";
    const emoji = hasBeat ? "📈" : hasMissed ? "📉" : "📊";

    return {
        type: "AdaptiveCard",
        version: "1.2",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        body: [
            // Title alert bar
            {
                type: "ColumnSet",
                columns: [
                    {
                        type: "Column", width: "stretch",
                        items: [{
                            type: "TextBlock",
                            text: `⚡ ${emoji} US Economic Release`,
                            size: "Large", weight: "Bolder"
                        }]
                    },
                    {
                        type: "Column", width: "auto",
                        items: [{
                            type: "TextBlock",
                            text: `${event.datetimeUtc} UTC`,
                            size: "Small", isSubtle: true, horizontalAlignment: "Right"
                        }]
                    }
                ]
            },
            {
                type: "TextBlock",
                text: event.eventName,
                size: "Medium", weight: "Bolder",
                spacing: "Small", separator: true
            },
            // Key Values
            {
                type: "ColumnSet",
                spacing: "Small",
                separator: true,
                columns: [
                    {
                        type: "Column", width: "1",
                        items: [
                            { type: "TextBlock", text: "Actual", weight: "Bolder", size: "Small", horizontalAlignment: "Center" },
                            { type: "TextBlock", text: event.actual || "—", color: actualColor, size: "Large", weight: "Bolder", horizontalAlignment: "Center" }
                        ]
                    },
                    {
                        type: "Column", width: "1",
                        items: [
                            { type: "TextBlock", text: "Forecast", weight: "Bolder", size: "Small", horizontalAlignment: "Center" },
                            { type: "TextBlock", text: event.forecast || "—", size: "Large", horizontalAlignment: "Center" }
                        ]
                    },
                    {
                        type: "Column", width: "1",
                        items: [
                            { type: "TextBlock", text: "Previous", weight: "Bolder", size: "Small", horizontalAlignment: "Center" },
                            { type: "TextBlock", text: event.previous || "—", size: "Large", horizontalAlignment: "Center" }
                        ]
                    }
                ]
            },
            {
                type: "TextBlock",
                text: resultLabel,
                weight: "Bolder",
                color: hasBeat ? "Good" : hasMissed ? "Attention" : "Default",
                spacing: "Small", separator: true
            }
        ]
    };
}

module.exports = { buildCalendarAlertCard };
