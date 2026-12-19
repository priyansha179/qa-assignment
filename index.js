// npm i puppeteer
const puppeteer = require("puppeteer");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
    const browser = await puppeteer.launch({ headless: false, defaultViewport: null });
    const page = await browser.newPage();

    await page.goto("https://authorized-partner.vercel.app/", { waitUntil: "networkidle2" });
    await sleep(1500);

    // Click "Join Us Now"
    await page.waitForSelector('a[href="/register"] button', { visible: true });
    await page.click('a[href="/register"] button');
    await sleep(1500);

    // Tick the terms checkbox
    await page.waitForSelector("#remember", { visible: true });
    await page.click("#remember");
    await sleep(1500);

    // Wait until Continue is enabled 
    await page.waitForFunction(() => {
        const btn = [...document.querySelectorAll("button")].find(
            (b) => b.textContent.trim() === "Continue"
        );
        return btn && !btn.classList.contains("cursor-not-allowed");
    });
    await sleep(1500);

    // Click Continue
    const [continueBtn] = await page.$$("xpath/.//button[normalize-space()='Continue']");
    await continueBtn.click();
    await sleep(1500);

    console.log("Now at:", page.url());
    // await browser.close();
})();