/**
 * Builds a Teams Adaptive Card matching the "Morning Macro Brief" design.
 * @param {Array} data — output from fetchAndCompute()
 * @returns {Object} Adaptive Card JSON object
 */
function buildCard(data) {
    const now = new Date();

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
                    // String weights (standard format)
                    width: ["2", "1", "1", "1", "1", "1"][index],
                    items: [{
                        type: "TextBlock",
                        text: isHeader ? cellObj : cellObj.text,
                        weight: isHeader ? "Bolder" : (cellObj.weight || "Default"),
                        color: isHeader ? "Default" : (cellObj.color || "Default"),
                        size: "Small",
                        horizontalAlignment: index === 0 ? "Left" : "Right"
                    }]
                };
            })
        };
    };

    const headerRow = createRow(["Contract", "Last", "Chg", "Chg %", "Session H", "Session L"], true);
    // Add a top separator to the header row so we still get our lines!
    headerRow.separator = true;

    const dataRows = data.map(item => {
        const color = item.chgNum >= 0 ? "Good" : "Attention";
        return createRow([
            { text: item.label, weight: "Bolder" },
            { text: item.last },
            { text: item.chg, color: color },
            { text: item.chgPct, color: color, weight: "Bolder" },
            { text: item.sessionH },
            { text: item.sessionL }
        ], false);
    });

    // Add separator to the first data row so a line draws under the header
    if (dataRows.length > 0) {
        dataRows[0].separator = true;
    }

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
                            type: "TextBlock", text: "📊 Morning Macro Brief", size: "Large", weight: "Bolder"
                        }]
                    },
                    {
                        type: "Column", width: "auto",
                        items: [{
                            type: "TextBlock", text: `${dateStr}  |  08:30 GMT`, size: "Small", isSubtle: true, horizontalAlignment: "Right"
                        }]
                    }
                ]
            },
            {
                type: "TextBlock",
                text: "MACRO OVERVIEW — AGRI CLOSE → 07:00 GMT",
                size: "Small", isSubtle: true, weight: "Bolder", spacing: "Small",
                separator: true // Draw line above this text
            },
            // Insert Header directly
            headerRow,
            // Insert Data
            ...dataRows,
            {
                type: "TextBlock",
                text: "Change = Close @ 08:00 AM GMT  −  Close @ 07:00 PM GMT (prev session)",
                size: "Default", isSubtle: true, spacing: "Small",
                separator: true // Draw line above the footer
            }
        ]
    };
}

module.exports = { buildCard };
