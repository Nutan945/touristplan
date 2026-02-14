const puppeteer = require("puppeteer-extra");
const StealthPlugin = require("puppeteer-extra-plugin-stealth");

// add stealth mode
puppeteer.use(StealthPlugin());

async function scrapeRedbus(source, dest) {
  const url = `https://www.redbus.in/bus-tickets/${source}-to-${dest}`;

  const browser = await puppeteer.launch({
    headless: "new",
    ignoreHTTPSErrors: true,
    args: [
      "--disable-http2",
      "--disable-features=IsolateOrigins,site-per-process",
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-infobars",
      "--window-size=1280,800",
      "--disable-blink-features=AutomationControlled",
      "--disable-extensions",
      "--disable-gpu",
    ]
  });

  const page = await browser.newPage();

  // Spoof UA
  await page.setUserAgent(
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
    "(KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
  );

  // Spoof viewport
  await page.setViewport({ width: 1280, height: 800 });

  console.log("Loading page:", url);

  try {
    await page.goto(url, {
      waitUntil: "networkidle0",
      timeout: 60000
    });
  } catch (e) {
    console.log("HTTP/2 error, retrying with weaker mode...");
    await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 60000
    });
  }

  // Scroll to load dynamic results
  await autoScroll(page);

  // Wait until bus cards load
  await page.waitForSelector(".bus-card", { timeout: 60000 });

  // Extract bus data
  const buses = await page.evaluate(() => {
    return [...document.querySelectorAll(".bus-card")].map(bus => ({
      operator: bus.querySelector(".travels")?.innerText || "Unknown",
      departure: bus.querySelector(".dp-time")?.innerText || "N/A",
      arrival: bus.querySelector(".arr-time")?.innerText ||
               bus.querySelector(".bp-time")?.innerText ||
               "N/A",
      duration: bus.querySelector(".dur")?.innerText || "N/A",
      price: bus.querySelector(".fare")?.innerText || "N/A"
    }));
  });

  await browser.close();
  return buses;
}

// Auto scroll page to load React content
async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 400;

      const timer = setInterval(() => {
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= document.body.scrollHeight - 200) {
          clearInterval(timer);
          resolve();
        }
      }, 300);
    });
  });
}

// Run scraper
(async () => {
  const result = await scrapeRedbus("Nashik", "Mumbai");
  console.log(result);
})();
