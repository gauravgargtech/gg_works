require("../config/config");
const cron = require("node-cron");
const populateDataInRedis = require("./populate_data");
const dayjs = require("dayjs");
const utc = require("dayjs/plugin/utc.js");
const timezone = require("dayjs/plugin/timezone.js");
const { sendPushNotif } = require("../config/telegram_notify");

const forexSma200 = require("./forex_sma_200.js");

const tripleEmaChecker = require("./triple_ema_checker.js");

const autoForexOrder = require("./auto_forex_order");

const obDetector = require("./ob_detector.js");
const autoCryptoOrder = require("./auto_crypto_order.js");
const cisdLookup = require("./cisd.js");

const forexEma200 = require("./forex_ema_200.js");

const marketCloser = require("./market_closer.js");
const capitalCrypto = require("./capital_crypto.js");
const xau15Minutes = require("./xau_15_minute.js");
const bhediya = require("./bhediya.js");

const btcWigs = require("./btc_wigs.js");
const trendlineCrypto = require("./trendline_crypto.js");
const coingeckoPairs = require("./coingecko_pairs.js");

const forexAdaptiveTrendline = require("./forex_adaptive_trendline.js");
const cryptoBos4Hr = require("./crypto_bos_4_hr.js");
const forexBos4Hr = require("./forex_bos_4hr.js");
const cryptoEma980 = require("./crypto_980.js");

const theForexPerfectMapo = require("./mapo_forex_perfect.js");
dayjs.extend(utc);
dayjs.extend(timezone);

const sleep = (seconds) =>
  new Promise((resolve) => setTimeout(resolve, seconds * 1000));

cron.schedule("*/15 * * * *", async () => {
  await sleep(30);
  try {
    await theForexPerfectMapo("15m");
    //await autoCryptoOrder();
  } catch (err) {
    console.error("Error in theForexPerfectMapo: ", err);
    await sendPushNotif("Error in theForexPerfectMapo: " + err.message);
  }
  await sleep(5);

  try {
    //await tripleEmaChecker("15m");
    //await autoCryptoOrder();
  } catch (err) {
    console.error("Error in tripleEmaChecker: ", err);
    await sendPushNotif("Error in tripleEmaChecker: " + err.message);
  }
  await sleep(5);
});

cron.schedule("0 */1 * * *", async () => {
  await sleep(20);

  console.log("Running cryptoEma980");
  try {
    await cryptoEma980();
  } catch (err) {
    console.error("Error in cryptoEma980: ", err);
    await sendPushNotif("Error in cryptoEma980: " + err.message);
  }

  await sleep(10);

  try {
    await forexEma200();
  } catch (err) {
    console.error("Error in forexEma200: ", err);
    await sendPushNotif("Error in forexEma200: " + err.message);
  }
});

cron.schedule(
  "0 0,4,8,12,16,20 * * *",
  async () => {
    console.log("Running forexBos4Hr");

    //await sleep(240);

    try {
      //await forexSma200();
    } catch (err) {
      console.error("Error in forexSma200: ", err);
      await sendPushNotif("Error in forexSma200: " + err.message);
    }
  },
  {
    timezone: "Australia/Brisbane",
  },
);

cron.schedule("0 */12 * * *", async () => {
  await populateDataInRedis();
});
