const axios = require("axios");
const cheerio = require("cheerio");

async function run() {
    const dateStr = "2026-03-24";
    for (let tz = 1; tz <= 80; tz++) {
        const body = new URLSearchParams();
        body.append("country[]", "5");
        body.append("importance[]", "3");
        body.append("dateFrom", dateStr);
        body.append("dateTo", dateStr);
        body.append("timeZone", tz.toString());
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
                        "User-Agent": "Mozilla/5.0",
                        "X-Requested-With": "XMLHttpRequest",
                        "Content-Type": "application/x-www-form-urlencoded"
                    }
                }
            );

            const html = res.data.data || "";
            const $ = cheerio.load(`<table>${html}</table>`);
            const firstEvent = $("tr.js-event-item").first().attr("data-event-datetime");
            if (firstEvent) {
                if (firstEvent.includes("13:45") || firstEvent.includes("14:00") && Number(tz) !== 72) {
                    console.log(`TZ ${tz} -> ${firstEvent}`);
                }
            }
        } catch (err) { }
    }
}
run();
