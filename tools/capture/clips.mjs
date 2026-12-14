// Records the short screen clips used by the tales (webm) from a running Heraldry on the pantheon dataset.
// Usage: BASE=http://localhost:5290 node clips.mjs [clip ...]   (no argument: every clip)
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { library, world, importPantheon, palette, out } from './lib.mjs';

const posts = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../content/posts');
const ffmpeg = process.env.FFMPEG ?? path.join(os.homedir(), 'AppData/Local/ms-playwright/ffmpeg-1013/ffmpeg-win64.exe');
const btn = (page, re) => page.locator('button', { hasText: new RegExp(re.source, 'i') }).first();
const wait = (page, ms) => page.waitForTimeout(ms);
// A failing step is logged and skipped so one fragile selector does not lose the whole clip.
const tryStep = async (label, fn) => { try { await fn(); } catch (e) { console.warn('  step failed:', label, e.message.split('\n')[0]); } };

const campaign = page => page.getByText(/Psyche's pilgrimage/).first();

// Each clip: setup (not recorded, trimmed away), then the recorded actions.
const clips = {
  'layers': ['a-cartographers-toolkit', async page => {
    await world(page);
    return async () => {
      await wait(page, 1200);
      for (const layer of ['ROUTES', 'BANNERS', 'SCROLLS', 'GUILDS']) {
        await tryStep(layer, async () => { await btn(page, new RegExp('^' + layer + '$')).click(); await wait(page, 1300); });
      }
      for (const layer of ['ROUTES', 'BANNERS', 'SCROLLS', 'GUILDS']) {
        await tryStep(layer, async () => { await btn(page, new RegExp('^' + layer + '$')).click(); await wait(page, 500); });
      }
      await wait(page, 1200);
    };
  }],
  'palettes': ['the-land', async page => {
    await world(page);
    return async () => {
      await wait(page, 1200);
      for (const p of [/by house/i, /by level/i, /by craft/i, /by identity/i, /colour-blind/i, /by house/i, /by level/i, /colour-blind/i, /by house/i]) {
        await tryStep(String(p), async () => { await palette(page, p); await wait(page, 2200); });
      }
    };
  }],
  'campaign-live': ['one-campaign-three-lenses', async page => {
    await world(page);
    return async () => {
      await wait(page, 800);
      await campaign(page).click();
      await wait(page, 14000);
    };
  }],
  'time-replay': ['time-as-a-lens', async page => {
    await world(page);
    await campaign(page).click(); await wait(page, 2500);
    await tryStep('pause', () => page.locator('button', { hasText: /❚❚|▶/ }).first().click());
    return async () => {
      await wait(page, 800);
      const y = 886, x0 = 296, x1 = 1244;
      await page.mouse.move(x0, y); await page.mouse.down();
      for (let i = 0; i <= 40; i++) { await page.mouse.move(x0 + (x1 - x0) * i / 40, y); await wait(page, 90); }
      for (let i = 40; i >= 12; i--) { await page.mouse.move(x0 + (x1 - x0) * i / 40, y); await wait(page, 90); }
      await page.mouse.up();
      await wait(page, 1200);
    };
  }],
  'timeline-focus': ['the-expedition-log', async page => {
    await world(page);
    await btn(page, /^CHRONICLE$/).click(); await wait(page, 1500);
    await btn(page, /TIMELINE/).click(); await wait(page, 2500);
    return async () => {
      await wait(page, 1500);
      await tryStep('lane', async () => { await page.mouse.click(325, 337); await wait(page, 4500); });
      await tryStep('scroll', async () => { await page.mouse.click(590, 337); await wait(page, 4500); });
    };
  }],
  'navigation': ['reading-the-land', async page => {
    await world(page);
    return async () => {
      await wait(page, 1200);
      await tryStep('province', async () => { await btn(page, /Olympus/).click(); await wait(page, 4000); });
      await tryStep('citadel', async () => { await btn(page, /Zeus Gateway/).click(); await wait(page, 4000); });
      await tryStep('up 1', async () => { await btn(page, /UP$/).click(); await wait(page, 3500); });
      await tryStep('up 2', async () => { await btn(page, /UP$/).click(); await wait(page, 3500); });
    };
  }],
  'federation-drill': ['federated-knowledge', async page => {
    await library(page);
    await importPantheon(page);
    await page.getByPlaceholder(/Filter/).fill('pantheon'); await wait(page, 1200);
    return async () => {
      await wait(page, 1500);
      await page.getByText('Da Pantheon', { exact: true }).first().click();
      await page.waitForSelector('.ex-stage', { timeout: 30000 });
      await tryStep('skip', async () => { await page.locator('.hd-genesis-skip').first().click({ force: true, timeout: 20000 }); });
      await wait(page, 3500);
      await tryStep('drill', async () => { await page.mouse.dblclick(480, 445); await wait(page, 7000); });
      await tryStep('home', async () => { await btn(page, /HOME/).click(); await wait(page, 4000); });
    };
  }],
  'progress-clip': ['the-royal-progress', async page => {
    await world(page);
    return async () => {
      await wait(page, 1000);
      await btn(page, /begin the royal progress/).click(); await wait(page, 4000);
      for (let i = 0; i < 3; i++) {
        await tryStep('next', async () => { await page.keyboard.press('ArrowRight'); await wait(page, 3800); });
      }
    };
  }],
  'radar-filter': ['the-radar', async page => {
    await world(page);
    await btn(page, /^GUILD$/).click(); await wait(page, 1500);
    await btn(page, /RADAR/).click(); await wait(page, 2500);
    return async () => {
      await wait(page, 1500);
      for (const [label, y] of [['database', 263], ['azure', 283], ['python', 323]]) {
        await tryStep(label, async () => { await page.mouse.click(315, y); await wait(page, 2200); });
      }
      await tryStep('clear', async () => { await page.keyboard.press('Escape'); await wait(page, 1500); });
      await tryStep('entry', async () => { await page.mouse.click(851, 336); await wait(page, 4000); });
    };
  }],
  'chord-unfold': ['trade-routes', async page => {
    await world(page);
    await btn(page, /COUPLING/).click(); await wait(page, 3000);
    return async () => {
      await wait(page, 1500);
      await tryStep('isolate', async () => { await page.mouse.click(575, 598); await wait(page, 3000); });
      await tryStep('unfold', async () => { await page.mouse.dblclick(575, 598); await wait(page, 4000); });
      await page.keyboard.press('Escape'); await wait(page, 2000);
      await page.keyboard.press('Escape'); await wait(page, 2500);
    };
  }],
};

const wanted = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const [name, [post, build]] of Object.entries(clips)) {
  if (wanted.length && !wanted.includes(name)) continue;
  console.log('clip', name);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'clip-'));
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, recordVideo: { dir, size: { width: 1600, height: 900 } } });
  const page = await ctx.newPage();
  page.setDefaultTimeout(8000);
  const t0 = Date.now();
  try {
    const record = await build(page);
    const start = (Date.now() - t0) / 1000;
    await record();
    await page.close(); await ctx.close();
    const raw = fs.readdirSync(dir).find(f => f.endsWith('.webm'));
    const dest = path.join(posts, post, name + '.webm');
    execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', start.toFixed(2), '-i', path.join(dir, raw), '-an', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '34', '-deadline', 'good', '-cpu-used', '4', dest]);
    console.log('->', post, name + '.webm', (fs.statSync(dest).size / 1024).toFixed(0) + ' KB');
  } catch (e) { console.error('FAILED', name, e.message.split('\n')[0]); await ctx.close().catch(() => {}); }
}
await browser.close();
