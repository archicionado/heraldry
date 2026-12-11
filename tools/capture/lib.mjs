// Regenerates every screenshot used by the tales from a running Heraldry on the pantheon dataset.
// Usage: BASE=http://localhost:5290 OUT=../../static-shots node capture.mjs [scene ...]
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

export const base = process.env.BASE ?? 'http://localhost:5290';
export const out = path.resolve(process.env.OUT ?? 'C:/tmp/shots');
fs.mkdirSync(out, { recursive: true });

export async function open(opts = {}) {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1, ...opts });
  const page = await ctx.newPage();
  return { browser, ctx, page };
}

export async function library(page) {
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForSelector('.ex-cards, .lib-star', { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(5000);
}

export const pantheonDir = process.env.PANTHEON_DIR ?? 'C:/nobackup/archicionado/pantheon';

// The tales use the up-to-date pantheon repository, imported through the library's folder import.
export async function importPantheon(page) {
  await page.locator('input[aria-label="Import a folder"]').setInputFiles(pantheonDir);
  await page.getByText('Da Pantheon', { exact: true }).first().waitFor({ timeout: 60000 });
  await page.waitForTimeout(1500);
}

// Tartarus is a standalone workspace of the pantheon repository (its own terrains, ADRs and radar).
async function importTartarus(page) {
  await page.locator('input[aria-label="Import a folder"]').setInputFiles(pantheonDir + '/tartarus');
  await page.getByText('Tartarus', { exact: true }).first().waitFor({ timeout: 60000 });
  await page.waitForTimeout(1500);
}

export async function world(page, name = 'Da Pantheon', filter = 'pantheon') {
  await library(page);
  if (name === 'Da Pantheon') await importPantheon(page);
  else if (name === 'Tartarus') { await importTartarus(page); filter = 'tartarus'; }
  if (filter) { await page.getByPlaceholder(/Filter/).fill(filter); await page.waitForTimeout(1200); }
  await page.getByText(name, { exact: true }).first().click();
  await page.waitForSelector('.ex-stage', { timeout: 30000 });
  const skip = page.locator('.hd-genesis-skip').first();
  await skip.waitFor({ state: 'visible', timeout: 20000 }).catch(() => {});
  for (let i = 0; i < 5 && await skip.isVisible().catch(() => false); i++) {
    await skip.click({ force: true, timeout: 3000 }).catch(() => {});
    await page.waitForTimeout(1500);
  }
  await page.locator('button', { hasText: /^Chronicle$/ }).waitFor({ state: 'visible', timeout: 30000 });
  await page.waitForTimeout(1500);
}

// The palettes live in a hover menu in the header: open it, pick an entry (a palette or the colour-blind switch), and move away so it folds.
export async function palette(page, re) {
  await page.locator('.ex-palette .ex-pop').hover();
  await page.locator('.ex-palette .ex-pop-menu button', { hasText: re }).click();
  await page.mouse.move(800, 500);
  await page.waitForTimeout(400);
}

export const shot = async (page, name, clip) => {
  const file = path.join(out, name + '.png');
  await page.screenshot({ path: file, ...(clip ? { clip } : {}) });
  console.log('shot', name);
};
