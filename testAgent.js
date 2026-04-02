const axios = require("axios");

async function run() {
    const today = new Date();
    const dateStr = today.toISOString().split("T")[0];

    const body = new URLSearchParams();
    body.append("country[]", "5");
    body.append("importance[]", "3");
    body.append("dateFrom", dateStr);
    body.append("dateTo", dateStr);
    body.append("timeZone", "8");
    body.append("timeFilter", "timeRemain");
    body.append("currentTab", "today");
    body.append("submitFilters", "1");
    body.append("limit_from", "0");

    try {
        const res = await axios.post(
            "https://www.investing.com/economic-calendar/Service/getCalendarFilteredData",
            body.toString(),
            {
                headers: {
                    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
                    "X-Requested-With": "XMLHttpRequest",
                    "Content-Type": "application/x-www-form-urlencoded",
                    "Referer": "https://www.investing.com/economic-calendar/",
                    "Accept": "application/json, text/javascript, */*; q=0.01",
                    "Origin": "https://www.investing.com"
                }
            }
        );
        console.log("Status:", res.status);
        if (res.data && res.data.data) {
            console.log("Length of HTML:", res.data.data.length);
        } else {
            console.log("No payload body:", res.data);
        }
    } catch (e) {
        console.error("Failed:", e.response ? e.response.status : e.message);
    }
}
run();
