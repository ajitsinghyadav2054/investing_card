function buildAfternoonCard(groupData) {
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-GB", { weekday: "long", day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });

    const colWidths = ["2", "1", "1", "1", "1", "1", "1"];

    const createRow = (cells, isHeader = false) => ({
        type: "ColumnSet",
        spacing: "Small",
        columns: cells.map((c, i) => ({
            type: "Column",
            width: colWidths[i],
            items: [{
                type: "TextBlock",
                text: isHeader ? c : String(c.text),
                weight: isHeader ? "Bolder" : (c.weight || "Default"),
                color: isHeader ? "Default" : (c.color || "Default"),
                size: "Small",
                wrap: true,
                horizontalAlignment: i === 0 ? "Left" : "Right"
            }]
        }))
    });

    const card = {
        type: "AdaptiveCard",
        version: "1.2",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        msteams: { width: "Full" },
        body: []
    };

    const formatNum = (val) => (val === null || val === undefined || isNaN(val)) ? "—" : Number(val).toLocaleString("en-US", { maximumFractionDigits: 2 });
    const formatChg = (val) => val > 0 ? `+${formatNum(val)}` : formatNum(val);
    const getColor = (val) => {
        if (val === null || isNaN(val)) return "Default";
        return val > 0 ? "Good" : (val < 0 ? "Attention" : "Default");
    };

    // 1. Group Title
    card.body.push({
        type: "TextBlock",
        text: groupData.title.toUpperCase(),
        size: "Medium",
        isSubtle: true,
        weight: "Bolder",
        spacing: "Medium",
        separator: true,
        color: "Accent"
    });

    // 2. Table Headers
    const header = createRow(["Contract", "Settle", "Chg", "Volume", "OI", "ΔOI", "ΔV"], true);
    header.separator = true;
    card.body.push(header);

    // 3. Exact Contract Data Rows
    groupData.contracts.forEach((contract, rowIdx) => {
        const row = createRow([
            { text: contract.label, weight: "Bolder" },
            { text: formatNum(contract.settle) },
            { text: formatChg(contract.chg), color: getColor(contract.chg) },
            { text: formatNum(contract.volume), weight: "Bolder" },
            { text: formatNum(contract.oi) },
            { text: formatChg(contract.delOi), color: getColor(contract.delOi) },
            { text: formatChg(contract.delVolume), color: getColor(contract.delVolume) }
        ], false);

        if (rowIdx === 0) row.separator = true;
        card.body.push(row);
    });

    // Add the timestamp footer subtly to every isolated card
    card.body.push({
        type: "TextBlock",
        text: `Daily Settlement & TAS Summary  |  ${dateStr}`,
        size: "Small",
        isSubtle: true,
        horizontalAlignment: "Right",
        spacing: "Medium",
        separator: true
    });

    return card;
}

module.exports = { buildAfternoonCard };
