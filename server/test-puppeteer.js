require('dotenv').config();
const puppeteer = require('puppeteer-core');

(async () => {
    try {
        console.log('Launching browser with path:', process.env.PUPPETEER_EXECUTABLE_PATH);
        const browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox'],
            executablePath: process.env.PUPPETEER_EXECUTABLE_PATH
        });
        console.log('Browser launched successfully!');
        console.log('Version:', await browser.version());
        await browser.close();
        console.log('Browser closed.');
    } catch (error) {
        console.error('Error launching browser:', error);
    }
})();
