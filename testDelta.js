require("dotenv").config();
const axios = require("axios");

async function checkSpreadDelta() {
    const token = process.env.OHLC_API_TOKEN;
    const tasUrl = "https://qh-api.corp.hertshtengroup.com/api/v2/tas/";

    console.log("Requesting TAS data for LCCK26-N26...");
    try {
        const body = {
            products: [{
                id: "LCCK26-N26",
                dates: ["2026-03-24"], // Based on yesterday's settlement
                start: "00:00:00",
                end: "23:59:59"
            }]
        };

        const res = await axios.post(tasUrl, body, {
            headers: { Authorization: token, Accept: "application/json", "Content-Type": "application/json" }
        });

        const trades = res.data?.data || [];
        console.log(`Received ${trades.length} trade trace rows for LCCK26-N26.`);

        let sumBuy = 0;
        let sumSell = 0;

        trades.forEach(t => {
            if (t.side === 1) sumBuy += (t.qty || 0);
            else if (t.side === -1) sumSell += (t.qty || 0);
        });

        console.log(`\n📊 LCCK26-N26 Volume Analysis:`);
        console.log(`- Total Buy Volume: ${sumBuy}`);
        console.log(`- Total Sell Volume: ${sumSell}`);
        console.log(`- Volume Delta (Buy - Sell): ${sumBuy - sumSell}`);

    } catch (err) {
        console.error("❌ Failed to fetch TAS.", err.response ? err.response.data : err.message);
    }
}

checkSpreadDelta();
