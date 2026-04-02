const axios = require("axios");

async function probeTimezones() {
    const dateStr = "2026-03-24";
    console.log("Probing all timezone IDs...");

    const results = [];

    for (let tzId = 1; tzId <= 100; tzId++) {
        try {
            const body = new URLSearchParams();
            body.append("country[]", "5");
            body.append("importance[]", "3");
            body.append("dateFrom", dateStr);
            body.append("dateTo", dateStr);
            body.append("timeZone", String(tzId));
            body.append("timeFilter", "timeRemain");
            body.append("currentTab", "today");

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

            const html = res.data.data;
            if (html) {
                const match = html.match(/data-event-datetime="([^"]+)"/);
                if (match) {
                    results.push(`TZ ${tzId}: ${match[1]}`);
                }
            }
        } catch (err) {
            // Skip failed
        }
    }

    console.log(results.join("\n"));
}
probeTimezones();
