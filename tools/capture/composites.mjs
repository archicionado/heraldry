// Builds composite images from the assets already exported into the post bundles.
// Usage: node composites.mjs
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';

const posts = path.resolve(import.meta.dirname, '../../content/posts');
const url = (post, file) => pathToFileURL(path.join(posts, post, file)).href;

const css = `
body{margin:0;background:#1a120a;font-family:Georgia,serif;color:#e8d9b0}
.grid{display:grid;gap:18px;padding:24px;box-sizing:border-box}
.tile{background:radial-gradient(circle at 50% 40%,#efe0b0,#d9bf83);border-radius:6px;display:flex;flex-direction:column;
  align-items:center;justify-content:center;overflow:hidden;position:relative;padding:10px;box-sizing:border-box}
.tile.dark{background:#000;padding:0}
.tile img{max-width:100%;max-height:100%;object-fit:contain;min-height:0}
.tile b{position:absolute;left:12px;top:8px;font-size:15px;letter-spacing:.12em;text-transform:uppercase;color:#6b4a1c}
.tile.dark b{color:#d9b25a;text-shadow:0 0 6px #000}
.tile.dark img{width:100%;height:100%;object-fit:cover;object-position:60% 50%}
`;

const jobs = {
  'a-cartographers-toolkit/views-overview.png': {
    width: 1800, height: 1000,
    style: 'grid-template-columns:1.3fr 1fr 1fr;grid-template-rows:1fr 1fr',
    tiles: [
      ['World', url('the-land', 'world.png'), 'dark', 'grid-row:1/3'],
      ['Chord', url('trade-routes', 'chord.svg')],
      ['Sunburst', url('sunburst-and-compass', 'sunburst.svg')],
      ['Timeline', url('the-expedition-log', 'timeline.svg')],
      ['Radar', url('the-radar', 'radar.svg')],
    ],
  },
  'time-as-a-lens/time-both.png': {
    width: 1800, height: 760,
    style: 'grid-template-columns:1.2fr 1fr',
    tiles: [
      ['Decisions', url('the-expedition-log', 'timeline.svg')],
      ['Radar', url('the-radar', 'radar.svg')],
    ],
  },
  'teaching-with-the-map/classroom.png': {
    width: 1800, height: 1000,
    style: 'grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr',
    tiles: [
      ['Chord', url('trade-routes', 'chord.svg')],
      ['Timeline', url('the-expedition-log', 'timeline.svg')],
      ['Radar', url('the-radar', 'radar.svg')],
      ['Sunburst', url('sunburst-and-compass', 'sunburst.svg')],
    ],
  },
};

const browser = await chromium.launch();
for (const [out, job] of Object.entries(jobs)) {
  const page = await browser.newPage({ viewport: { width: job.width, height: job.height } });
  const tiles = job.tiles.map(([label, src, cls = '', extra = '']) =>
    `<div class="tile ${cls}" style="${extra}"><b>${label}</b><img src="${src}"></div>`).join('');
  const tmp = path.join(os.tmpdir(), 'heraldry-composite.html');
  fs.writeFileSync(tmp, `<style>${css}</style><div class="grid" style="height:${job.height}px;${job.style}">${tiles}</div>`);
  await page.goto(pathToFileURL(tmp).href);
  await page.waitForTimeout(500);
  const dest = path.join(posts, out);
  await page.screenshot({ path: dest });
  console.log('->', out, fs.statSync(dest).size);
  await page.close();
}
await browser.close();
