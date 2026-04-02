const axios = require("axios");

async function probeInvestingAPI() {
    const today = new Date();
    const yyyy = today.getUTCFullYear();
    const mm = String(today.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(today.getUTCDate()).padStart(2, "0");
    const dateStr = `${yyyy}-${mm}-${dd}`;

    console.log(`Probing Investing.com API for date: ${dateStr}`);

    try {
        const body = new URLSearchParams();
        body.append("country[]", "5");       // 5 = United States
        body.append("importance[]", "3");    // 3 stars = High Impact
        body.append("dateFrom", dateStr);
        body.append("dateTo", dateStr);
        body.append("timeZone", "8");        // GMT
        body.append("timeFilter", "timeRemain");
        body.append("currentTab", "today");
        body.append("submitFilters", "1");
        body.append("limit_from", "0");

        const res = await axios.post(
            "https://www.investing.com/economic-calendar/Service/getCalendarFilteredData",
            body.toString(),
            {
                headers: {
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                    "X-Requested-With": "XMLHttpRequest",
                    "Content-Type": "application/x-www-form-urlencoded",
                    "Referer": "https://www.investing.com/economic-calendar/",
                    "Accept": "application/json, text/javascript, */*; q=0.01",
                    "Origin": "https://www.investing.com"
                }
            }
        );

        console.log("✅ Status:", res.status);
        console.log("Response type:", typeof res.data);
        if (typeof res.data === "object") {
            console.log("Keys:", Object.keys(res.data));
        }
        console.log("Sample:", JSON.stringify(res.data).slice(0, 2000));
    } catch (err) {
        console.error("❌ Failed:", err.response?.status, err.response?.statusText);
        const detail = err.response?.data;
        if (typeof detail === "string") console.error(detail.slice(0, 500));
        else console.error(err.message);
    }
}

probeInvestingAPI();
