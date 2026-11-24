// Usage: node render.mjs <input.html> <output.pdf>
import { chromium } from 'file:///C:/Users/welcome/Desktop/bigwigss/bigwigshrm/client/node_modules/playwright-core/index.mjs';
import { pathToFileURL } from 'node:url';

const [, , input, output] = process.argv;
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(input).href, { waitUntil: 'load' });
await page.evaluate(async () => {
  await Promise.all(
    [...document.images].map((img) => (img.complete ? 1 : new Promise((resolve) => { img.onload = img.onerror = resolve; }))),
  );
});
await page.pdf({ path: output, format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false });
await browser.close();
