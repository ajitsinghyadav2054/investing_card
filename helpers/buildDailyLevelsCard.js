/**
 * Builds a Teams Adaptive Card for the "Previous Day Key Levels".
 * @param {Array} data — output from fetchDailyLevels()
 * @returns {Object} Adaptive Card JSON object
 */
function buildDailyLevelsCard(data) {
    const now = new Date();

    // "1": 5 equal width columns, "2": contract name gets double width to fit text
    const colWidths = ["2", "1", "1", "1", "1"];

    const dateStr = now.toLocaleDateString("en-GB", {
        weekday: "long", day: "2-digit", month: "short", year: "numeric", timeZone: "UTC",
    });

    const createRow = (cells, isHeader = false) => {
        return {
            type: "ColumnSet",
            spacing: "Small",
            columns: cells.map((cellObj, index) => {
                return {
                    type: "Column",
                    width: colWidths[index], // Use explicit string weights
                    items: [{
                        type: "TextBlock",
                        text: isHeader ? cellObj : String(cellObj.text),
                        weight: isHeader ? "Bolder" : (cellObj.weight || "Default"),
                        color: isHeader ? "Default" : (cellObj.color || "Default"),
                        size: "Small",
                        horizontalAlignment: index === 0 ? "Left" : "Right"
                    }]
                };
            })
        };
    };

    // Build the Header Row exactly as requested: Contract | Close | Settlement | High | Low
    const headerRow = createRow(["Contract", "Close", "Settlement", "High", "Low"], true);
    headerRow.separator = true;

    // Build the Data Rows
    const dataRows = data.map(item => {
        // If you want special colors based on things (like settlement diffs), you can add them below!
        return createRow([
            { text: item.label, weight: "Bolder" }, // Contract
            { text: item.close },                   // Close
            { text: item.settlement },              // Settlement
            { text: item.high },                    // High
            { text: item.low }                      // Low
        ], false);
    });

    // Draw separator under header
    if (dataRows.length > 0) dataRows[0].separator = true;

    return {
        type: "AdaptiveCard",
        version: "1.2",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        body: [
            {
                type: "ColumnSet",
                columns: [
                    {
                        type: "Column", width: "stretch",
                        items: [{
                            type: "TextBlock", text: "📊 Previous Day Levels", size: "Large", weight: "Bolder"
                        }]
                    },
                    {
                        type: "Column", width: "auto",
                        items: [{
                            type: "TextBlock", text: `${dateStr}`, size: "Small", isSubtle: true, horizontalAlignment: "Right"
                        }]
                    }
                ]
            },
            {
                type: "TextBlock",
                text: "DAILY MARKET OVERVIEW",
                size: "Small", isSubtle: true, weight: "Bolder", spacing: "Small",
                separator: true
            },
            // Insert Header
            headerRow,
            // Insert Data
            ...dataRows,
            {
                type: "TextBlock",
                text: "Sources: OHLC API & Daily Market Data",
                size: "Default", isSubtle: true, spacing: "Small",
                separator: true
            }
        ]
    };
}

module.exports = { buildDailyLevelsCard };
