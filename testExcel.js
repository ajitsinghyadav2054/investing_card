require("dotenv").config();
const { fetchExcelData } = require("./helpers/fetchExcelData");

fetchExcelData().then(r => {
    console.log("KC  →", r.kc);
    console.log("RC  →", r.rc);
    console.log("LCC →", r.lcc);
    console.log("CC Bags →", r.ccBags);
    console.log("CC Cash →", r.ccCash);
}).catch(console.error);
