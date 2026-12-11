// Draws the three alternatives to the chord (node-link, matrix, sankey) on the pantheon's system-level relationships, for trade-routes/annex.md.
// Usage: node annex.mjs   (writes the SVGs next to the post)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../content/posts/trade-routes-annex');
const color = { psyche: '#2cbd1c', zeus: '#c01c35', olympus: '#1e88e5', lethe: '#00acc1', moirai: '#d4a017', elysium: '#e0a020', erebos: '#5e35b1', asphodel: '#7a4a8c', tartarus: '#800080' };
const label = id => id[0].toUpperCase() + id.slice(1);
const links = [
  ['psyche', 'lethe'], ['psyche', 'olympus'], ['psyche', 'elysium'],
  ['zeus', 'erebos'], ['zeus', 'asphodel'], ['zeus', 'olympus'],
  ['olympus', 'lethe'], ['olympus', 'moirai'],
  ['moirai', 'elysium'], ['moirai', 'erebos'],
  ['elysium', 'asphodel'],
];
const font = 'font-family="Palatino Linotype, Georgia, serif"';
const wrap = (w, h, body, extra = '') => `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" ${font}>${extra}${body}</svg>\n`;
const write = (name, s) => { fs.writeFileSync(path.join(dir, name), s); console.log('->', name); };

// 1. Node-link
{
  const pos = { psyche: [90, 130], zeus: [90, 480], lethe: [340, 90], olympus: [340, 300], moirai: [590, 300], erebos: [590, 520], elysium: [820, 130], asphodel: [900, 400] };
  const defs = '<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#6b4a1c"/></marker></defs>';
  const edges = links.map(([a, b]) => {
    const [x1, y1] = pos[a], [x2, y2] = pos[b];
    const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    return `<line x1="${x1 + ux * 30}" y1="${y1 + uy * 30}" x2="${x2 - ux * 34}" y2="${y2 - uy * 34}" stroke="#6b4a1c" stroke-opacity=".7" stroke-width="2" marker-end="url(#a)"/>`;
  }).join('');
  const nodes = Object.entries(pos).map(([id, [x, y]]) =>
    `<circle cx="${x}" cy="${y}" r="28" fill="${color[id]}"/><text x="${x}" y="${y + 50}" text-anchor="middle" font-size="18" fill="#2b1c0e">${label(id)}</text>`).join('');
  write('node-link.svg', wrap(1000, 600, edges + nodes, defs + '<rect width="1000" height="600" fill="#f0e2b8"/>'));
}

// 2. Matrix
{
  const ids = ['psyche', 'zeus', 'olympus', 'lethe', 'moirai', 'elysium', 'erebos', 'asphodel', 'tartarus'];
  const c = 52, ox = 150, oy = 150;
  let b = `<rect width="${ox + c * 9 + 40}" height="${oy + c * 9 + 40}" fill="#f0e2b8"/>`;
  ids.forEach((id, i) => {
    b += `<text x="${ox - 10}" y="${oy + i * c + c / 2 + 5}" text-anchor="end" font-size="17" fill="#2b1c0e">${label(id)}</text>`;
    b += `<text transform="translate(${ox + i * c + c / 2 + 5},${oy - 10}) rotate(-60)" font-size="17" fill="#2b1c0e">${label(id)}</text>`;
  });
  ids.forEach((r, i) => ids.forEach((col, j) => {
    const on = links.some(([a, z]) => a === r && z === col);
    b += `<rect x="${ox + j * c}" y="${oy + i * c}" width="${c}" height="${c}" fill="${on ? color[r] : '#fbf3da'}" stroke="#d9c58f"/>`;
  }));
  b += `<text x="${ox}" y="40" font-size="18" fill="#6b4a1c">rows call columns</text>`;
  write('matrix.svg', wrap(ox + c * 9 + 40, oy + c * 9 + 40, b));
}

// 3. Sankey
{
  const layers = [['psyche', 'zeus'], ['olympus'], ['lethe', 'moirai'], ['elysium', 'erebos'], ['asphodel']];
  const W = 1000, H = 560, nw = 18, unit = 40, gap = 50;
  const out = id => links.filter(l => l[0] === id), inn = id => links.filter(l => l[1] === id);
  const node = {};
  layers.forEach((ids, li) => {
    const hs = ids.map(id => Math.max(out(id).length, inn(id).length, 1) * unit);
    let y = (H - (hs.reduce((a, b) => a + b, 0) + gap * (ids.length - 1))) / 2;
    ids.forEach((id, i) => { node[id] = { x: 40 + li * ((W - 80 - nw - 120) / (layers.length - 1)), y, h: hs[i], o: 0, i: 0 }; y += hs[i] + gap; });
  });
  let b = `<rect width="${W}" height="${H}" fill="#f0e2b8"/>`;
  links.forEach(([a, z]) => {
    const s = node[a], t = node[z];
    const y1 = s.y + s.o * unit + unit / 2, y2 = t.y + t.i * unit + unit / 2; s.o++; t.i++;
    const x1 = s.x + nw, x2 = t.x, m = (x1 + x2) / 2;
    b += `<path d="M${x1},${y1} C${m},${y1} ${m},${y2} ${x2},${y2}" fill="none" stroke="${color[a]}" stroke-opacity=".55" stroke-width="${unit - 6}"/>`;
  });
  Object.entries(node).forEach(([id, n]) => {
    b += `<rect x="${n.x}" y="${n.y}" width="${nw}" height="${n.h}" fill="${color[id]}"/><text x="${n.x + nw + 8}" y="${n.y + n.h / 2 + 6}" font-size="18" fill="#2b1c0e">${label(id)}</text>`;
  });
  write('sankey.svg', wrap(W, H, b));
}
