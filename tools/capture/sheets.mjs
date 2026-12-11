// Contact sheet of a clip (frames every few seconds) in C:/tmp/shots/sheet-<name>.png, to check recordings by eye.
// Usage: node sheets.mjs <clip.webm> [stepSeconds]
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';

const ffmpeg = path.join(os.homedir(), 'AppData/Local/ms-playwright/ffmpeg-1013/ffmpeg-win64.exe');
const file = path.resolve(process.argv[2]);
const step = Number(process.argv[3] ?? 2.5);
const name = path.basename(file, '.webm');
const probe = (() => { try { execFileSync(ffmpeg, ['-i', file]); } catch (e) { return String(e.stderr); } })();
const [, h, m, s] = /Duration: (\d+):(\d+):([\d.]+)/.exec(probe);
const dur = +h * 3600 + +m * 60 + +s;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sheet-'));
const frames = [];
for (let t = 0.3, i = 0; t < dur && i < 12; t += step, i++) {
  const f = path.join(dir, `f${i}.png`);
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', t.toFixed(2), '-i', file, '-frames:v', '1', '-vf', 'scale=640:-1', f]);
  if (fs.existsSync(f)) frames.push([t, f]);
}
const html = path.join(dir, 'sheet.html');
fs.writeFileSync(html, `<body style="margin:0;background:#000;display:grid;grid-template-columns:repeat(3,640px);gap:4px">${frames.map(([t, f]) => `<div style="position:relative"><img src="${pathToFileURL(f).href}" width=640><b style="position:absolute;left:4px;top:4px;color:#ff0;font:14px sans-serif">${t.toFixed(1)}s</b></div>`).join('')}</body>`);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1936, height: 400 * Math.ceil(frames.length / 3) } });
await page.goto(pathToFileURL(html).href);
await page.waitForTimeout(500);
await page.screenshot({ path: `C:/tmp/shots/sheet-${name}.png`, fullPage: true });
await browser.close();
console.log(name, dur.toFixed(1) + 's', frames.length + ' frames');
