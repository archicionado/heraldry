// Regenerates the static screenshots and SVG exports used by the tales, from a running Heraldry on the pantheon dataset.
// Usage: BASE=http://localhost:5290 node capture.mjs [scene ...]   (no argument: every scene)
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { open, library, world, importPantheon, shot, palette, out } from './lib.mjs';
import { inlineImages } from './inline-images.mjs';
import { trendArrow } from './trend-arrow.mjs';

const posts = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../content/posts');
const btn = (page, re) => page.locator('button', { hasText: new RegExp(re.source, 'i') }).first();
const settle = (page, ms = 3500) => page.waitForTimeout(ms);

// Clicks the ⤓ SVG button (nth one when several) and stores the downloaded file; Shift keeps the labels.
async function svg(page, name, { nth = 0, labels = true, viewBox, trend = false } = {}) {
  const [dl] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('button', { hasText: /SVG/ }).nth(nth).click({ modifiers: labels ? ['Shift'] : [] }),
  ]);
  const file = path.join(out, name + '.svg');
  await dl.saveAs(file);
  // the export keeps the panel's empty margins: crop to the drawing
  if (viewBox) {
    const [, , w, h] = viewBox.split(' ');
    const t = fs.readFileSync(file, 'utf8').replace(/viewBox="[^"]*"/, `viewBox="${viewBox}"`)
      .replace(/(<svg[^>]*?) width="\d+" height="\d+"/, `$1 width="${w}" height="${h}"`);
    fs.writeFileSync(file, t);
  }
  await inlineImages(file);
  if (trend) trendArrow(file);
}

const scenes = {
  async world(page) {
    await world(page);
    await shot(page, 'world');
    return [['the-land', 'world.png']];
  },
  async library(page) {
    await library(page);
    await importPantheon(page);
    await page.getByPlaceholder(/Filter/).fill('pantheon');
    await settle(page, 2000);
    await shot(page, 'library');
    return [['reading-the-land', 'library.png'], ['federated-knowledge', 'federation.png', 'library.png']];
  },
  async focus(page) {
    await world(page);
    await btn(page, /^Tartarus/).click();
    await settle(page, 4000);
    await shot(page, 'focus');
    return [['reading-the-land', 'focus.png']];
  },
  async chord(page) {
    await world(page);
    await btn(page, /COUPLING/).click(); await settle(page);
    await svg(page, 'chord');
    await page.getByText(/^Technologies$/i).first().click(); await settle(page);
    await palette(page, /by craft/i); await settle(page, 2000);
    await svg(page, 'chord-tech');
    return [['trade-routes', 'chord.svg'], ['trade-routes', 'chord-tech.svg']];
  },
  async 'chord-protocols'(page) {
    await world(page);
    await btn(page, /COUPLING/).click(); await settle(page);
    await page.locator('.ex-tl-head button', { hasText: /^Protocols$/ }).click(); await settle(page);
    await svg(page, 'chord-protocols');
    await shot(page, 'chord-protocols');
    // the arc's matching radar entries open in the right panel
    await page.locator('g.ex-ch-arc').filter({ hasText: /^HTTPS/ }).first().dispatchEvent('click'); await settle(page, 1500);
    await shot(page, 'chord-protocol-radar');
    return [['trade-routes', 'chord-protocols.svg'], ['trade-routes', 'chord-protocols.png'], ['trade-routes', 'chord-protocol-radar.png']];
  },
  async 'chord-filter'(page) {
    await world(page);
    await btn(page, /COUPLING/).click(); await settle(page);
    const arc = re => page.locator('g.ex-ch-arc').filter({ hasText: re }).first();
    await arc(/^Olympus$/).dispatchEvent('dblclick'); await settle(page, 2500);
    await arc(/^Athena Planner$/).dispatchEvent('click'); await settle(page, 1500);
    await page.locator('.ex-ch-techs button', { hasText: /^HTTPS/ }).click(); await settle(page, 1200);
    await shot(page, 'chord-protocol-filter');
    // a click on a ribbon lists every relationship it carries
    await page.locator('path.ex-ch-ribbon:not(.dim)').first().dispatchEvent('click'); await settle(page, 1500);
    await shot(page, 'chord-ribbon-list');
    return [['trade-routes', 'chord-protocol-filter.png'], ['trade-routes', 'chord-ribbon-list.png']];
  },
  async 'chord-direction'(page) {
    await world(page);
    await btn(page, /COUPLING/).click(); await settle(page);
    const arc = re => page.locator('g.ex-ch-arc').filter({ hasText: re }).first();
    await arc(/^Olympus$/).dispatchEvent('click'); await settle(page, 1500);
    await page.locator('.ex-ch-dir button', { hasText: /from/ }).click(); await settle(page, 1200);
    await shot(page, 'chord-from');
    await page.locator('.ex-ch-dir button', { hasText: /to$/ }).click(); await settle(page, 1200);
    await shot(page, 'chord-to');
    return [['trade-routes', 'chord-from.png'], ['trade-routes', 'chord-to.png']];
  },
  async hierarchy(page) {
    const card = name => page.locator('svg').getByText(name, { exact: true }).first();
    await world(page);
    await btn(page, /Hierarchy/).click(); await settle(page, 4000);
    await shot(page, 'hierarchy');
    await svg(page, 'hierarchy-overview');
    await card('Olympus').click(); await settle(page, 2000);
    await shot(page, 'hierarchy-focus');
    await page.locator('.ex-ch-dir button', { hasText: /from/ }).click(); await settle(page, 1500);
    await shot(page, 'hierarchy-from');
    await page.locator('.ex-ch-dir button', { hasText: /both/ }).click(); await settle(page, 1000);
    await card('Olympus').dblclick(); await settle(page, 3500);
    await palette(page, /by craft/i); await settle(page, 2000);
    await shot(page, 'hierarchy-dive');
    await svg(page, 'hierarchy-dive');
    return [['the-hierarchy', 'hierarchy.png'], ['the-hierarchy', 'hierarchy-overview.svg'],
      ['the-hierarchy', 'hierarchy-focus.png'], ['the-hierarchy', 'hierarchy-from.png'], ['the-hierarchy', 'hierarchy-dive.png'], ['the-hierarchy', 'hierarchy-dive.svg']];
  },
  async 'chord-zoom'(page) {
    const arc = re => page.locator('g.ex-ch-arc').filter({ hasText: re }).first();
    // dispatched on the element: once unfolded, the parent ring overlaps the arc's centre
    const zoom = async (re, ctrl) => { await arc(re).dispatchEvent('dblclick', { ctrlKey: ctrl }); await settle(page, 2500); };
    const examples = [['Asphodel › Pythia API', /^Asphodel$/, /Pythia API/, 'asphodel'], ['Olympus › Athena Planner', /^Olympus$/, /Athena Planner/, 'olympus']];
    const modes = [['zoom', false], ['scope', true]];
    const results = [];
    for (const [mode, ctrl] of modes) {
      const panels = [];
      for (const [title, provRe, citRe, id] of examples) {
        await world(page);
        await btn(page, /COUPLING/).click(); await settle(page);
        await zoom(provRe, false);
        await zoom(citRe, ctrl);
        const name = `chord-${mode}-${id}`;
        await svg(page, name);
        const s = fs.readFileSync(path.join(out, name + '.svg'), 'utf8');
        panels.push({ title, uri: 'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64') });
      }
      const W = 1000, H = 1000, T = 90;
      const body = panels.map((p, i) => `<text x="${i * W + W / 2}" y="62" text-anchor="middle" font-family="Palatino Linotype, Georgia, serif" font-size="34" fill="#6b4a1c">${p.title}</text>`
        + `<image x="${i * W}" y="${T}" width="${W}" height="${H}" href="${p.uri}"/>`).join('');
      const file = `chord-${mode}`;
      fs.writeFileSync(path.join(out, file + '.svg'), `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W * 2} ${H + T}" width="${W * 2}" height="${H + T}">${body}</svg>`);
      results.push(['trade-routes', file + '.svg']);
    }
    return results;
  },
  async 'chord-lenses'(page) {
    await world(page);
    await btn(page, /COUPLING/).click(); await settle(page);
    // containers of Olympus: unfold the province, then focus on it so only its citadels keep a labelled arc
    const arc = re => page.locator('g.ex-ch-arc').filter({ hasText: re }).first();
    await arc(/^Olympus$/).dispatchEvent('dblclick'); await settle(page, 2500);
    await arc(/^Olympus$/).dispatchEvent('dblclick', { ctrlKey: true }); await settle(page, 2500);
    const lenses = [['house', 'By house'], ['level', 'By level'], ['craft', 'By craft'], ['identity', 'By identity']];
    const panels = [];
    for (const [id, title] of lenses) {
      await palette(page, new RegExp('by ' + id, 'i')); await settle(page, 1800);
      await svg(page, `chord-by-${id}`);
      panels.push({ title, uri: 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(out, `chord-by-${id}.svg`)).toString('base64') });
    }
    const W = 1000, T = 80, body = panels.map((p, i) => {
      const x = (i % 2) * W, y = Math.floor(i / 2) * (W + T);
      return `<text x="${x + W / 2}" y="${y + 56}" text-anchor="middle" font-family="Palatino Linotype, Georgia, serif" font-size="34" fill="#6b4a1c">${p.title}</text><image x="${x}" y="${y + T}" width="${W}" height="${W}" href="${p.uri}"/>`;
    }).join('');
    fs.writeFileSync(path.join(out, 'chord-lenses.svg'), `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W * 2} ${(W + T) * 2}" width="${W * 2}" height="${(W + T) * 2}">${body}</svg>`);
    return [['trade-routes', 'chord-lenses.svg']];
  },
  async 'federated-filters'(page) {
    await world(page);
    await btn(page, /^GUILD$/).click(); await settle(page, 2000);
    await btn(page, /RADAR/).click(); await settle(page);
    const decided = page.locator('button[title^="Show only the technologies this workspace"]');
    const split = page.locator('button[title^="Show only the technologies the teams place"]');
    const pick = name => page.locator('button.ex-entry').filter({ has: page.locator('.ex-entry-title', { hasText: new RegExp(`^${name}$`) }) }).first().click();
    await decided.click(); await settle(page, 1000);
    await pick('PostgreSQL'); await settle(page, 1500);
    await shot(page, 'federated-decided');
    await decided.click(); await split.click(); await settle(page, 1000);
    await pick('Go'); await settle(page, 1500);
    await shot(page, 'federated-split');
    await decided.click(); await settle(page, 1000);
    await pick('RabbitMQ'); await settle(page, 1500);
    await shot(page, 'federated-both');
    return [];
  },
  async 'federated-radar'(page) {
    await world(page);
    await btn(page, /^GUILD$/).click(); await settle(page, 2000);
    await btn(page, /RADAR/).click(); await settle(page);
    await page.locator('button.ex-rd-fcard').first().click(); await settle(page, 1500);
    await shot(page, 'federated-radar');
    return [];
  },
  async 'radar-decisions'(page) {
    await world(page, 'Tartarus', 'tartarus');
    await btn(page, /^CHRONICLE$/).click(); await settle(page, 2000);
    await page.locator('button.ex-entry').filter({ has: page.locator('.ex-entry-title', { hasText: /Strip injected Authorization/ }) }).first().click();
    await settle(page, 2000);
    await page.locator('aside.ex-right .ex-scroll').evaluate(el => { el.scrollTop = el.scrollHeight; });
    await shot(page, 'adr-to-radar');
    await btn(page, /^GUILD$/).click(); await settle(page, 2000);
    await page.locator('button.ex-entry').filter({ has: page.locator('.ex-entry-title', { hasText: /^Keycloak$/ }) }).first().click();
    await settle(page, 2000);
    await page.getByText(/^Scrolls that concern it$/i).first().scrollIntoViewIfNeeded();
    await page.locator('.ex-vtl').evaluate(el => { el.closest('.ex-scroll').scrollTop = el.offsetTop - 40; });
    await shot(page, 'radar-to-adr');
    return [['the-radar', 'adr-to-radar.png'], ['the-radar', 'radar-to-adr.png']];
  },
  async timeline(page) {
    await world(page);
    await btn(page, /^CHRONICLE$/).click(); await settle(page, 2000);
    await btn(page, /TIMELINE/).click(); await settle(page);
    await svg(page, 'timeline');
    return [['the-expedition-log', 'timeline.svg']];
  },
  async radar(page) {
    await world(page);
    await btn(page, /^GUILD$/).click(); await settle(page, 2000);
    await btn(page, /RADAR/).click(); await settle(page);
    await page.locator('g.ex-rd-blip', { has: page.locator('title', { hasText: /^RabbitMQ$/ }) }).click(); await settle(page, 1500);
    await svg(page, 'radar', { trend: true });
    return [['the-radar', 'radar.svg']];
  },
  async terrains(page) {
    await world(page, 'Tartarus');
    await shot(page, 'terrains', { x: 1262, y: 705, width: 338, height: 175 });
    await page.getByText(/compare 2 terrains/i).first().click(); await settle(page, 4500);
    await shot(page, 'compare');
    await svg(page, 'sunburst', { nth: 1, labels: false });
    return [['sunburst-and-compass', 'terrains.png'], ['sunburst-and-compass', 'compare.png'], ['sunburst-and-compass', 'sunburst.svg']];
  },
  async progress(page) {
    await world(page);
    await btn(page, /begin the royal progress/).click(); await settle(page, 5000);
    await shot(page, 'progress');
    return [['the-royal-progress', 'progress.png']];
  },
  async shapes(page) {
    await world(page);
    await btn(page, /^Tartarus/).click(); await settle(page, 4000);
    await page.mouse.move(770, 500);
    for (let i = 0; i < 3; i++) { await page.mouse.wheel(0, -300); await page.waitForTimeout(300); }
    await settle(page, 3000);
    await shot(page, 'shapes');
    return [['the-land', 'shapes.png']];
  },
  async campaign(page) {
    await world(page);
    await page.getByText(/Psyche's pilgrimage/).first().click(); await settle(page, 9000);
    // the ⤓ SVG button downloads one file per card
    const files = [];
    page.on('download', async dl => {
      const file = path.join(out, dl.suggestedFilename());
      await dl.saveAs(file);
      await inlineImages(file);
      files.push(dl.suggestedFilename());
    });
    await page.locator('button', { hasText: /SVG/ }).first().click();
    await page.waitForTimeout(10000);
    return files.sort().map(f => ['one-campaign-three-lenses', f.replace(/^.*?-(\d+)\.svg$/, 'campaign-card-$1.svg'), f]);
  },
};

const wanted = process.argv.slice(2);
const { browser, page } = await open({ acceptDownloads: true });
for (const [name, run] of Object.entries(scenes)) {
  if (wanted.length && !wanted.includes(name)) continue;
  try {
    for (const [post, file, src = file] of await run(page)) {
      fs.copyFileSync(path.join(out, src), path.join(posts, post, file));
      console.log('->', post, file);
    }
  } catch (e) { console.error('FAILED', name, e.message.split('\n')[0]); }
}
await browser.close();
