// Renders each SVG of a page bundle to a png in C:/tmp/shots for a visual check.
import { chromium } from 'playwright';
import path from 'node:path';
const files = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
for (const f of files) {
  await page.goto('file:///' + path.resolve(f).replaceAll('\\', '/'));
  await page.screenshot({ path: 'C:/tmp/shots/chk-' + path.basename(f) + '.png' });
}
await browser.close();
