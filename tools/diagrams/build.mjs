// Generates the static diagrams used by the tales into their page bundles.
// Usage: node build.mjs   (run from this folder)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const posts = path.resolve(here, '../../content/posts');
const brand = path.resolve(here, '../../../src/Heraldry.Pre.Web/wwwroot/brand');
const write = (post, name, svg) => {
  fs.writeFileSync(path.join(posts, post, name), svg);
  console.log('wrote', post, name);
};

const C = { sea: '#0c1a1f', sea2: '#11262d', ink: '#fffff0', sand: '#b99d62', tenne: '#c8651b', murrey: '#8c2358',
  azure: '#244f9e', gules: '#a3212b', vert: '#2f7a3b', muted: '#b8b39b' };
const font = `font-family="Palatino Linotype, Palatino, Book Antiqua, Georgia, serif"`;
const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" ${font} font-size="${o.size ?? 18}" fill="${o.fill ?? C.ink}" text-anchor="${o.anchor ?? 'middle'}"${o.italic ? ' font-style="italic"' : ''}${o.spacing ? ` letter-spacing="${o.spacing}"` : ''}>${s}</text>`;

// One unified dataset, five dimensions, one chord per question that crosses them.
{
  const dims = [
    ['model', 'Model', 'C4 DSL', C.azure],
    ['decisions', 'Decisions', 'ADRs', C.gules],
    ['radar', 'Radar', 'tech maturity', C.vert],
    ['time', 'Time', 'history', C.sand],
    ['journeys', 'Journeys', 'campaigns', C.tenne],
  ];
  const scenarios = [
    ['model', 'radar', 'How mature is the technology this container uses?'],
    ['model', 'decisions', 'Which decisions shaped this element?'],
    ['decisions', 'radar', 'Did this decision pick technologies we now hold?'],
    ['decisions', 'time', 'How did the decision chain evolve?'],
    ['radar', 'time', 'When did this technology move from trial to adopt?'],
    ['journeys', 'model', 'Which elements does this journey cross?'],
    ['journeys', 'decisions', 'Which decisions govern this journey?'],
  ];
  const cx = 300, cy = 320, r = 210, rw = 22, slot = 0.13, gap = 0.12;
  const ends = Object.fromEntries(dims.map(d => [d[0], 0]));
  scenarios.forEach(([a, b]) => { ends[a]++; ends[b]++; });
  const total = Object.values(ends).reduce((s, n) => s + n * slot, 0) + gap * dims.length;
  const k = (2 * Math.PI) / total;
  const pt = (a, rad) => [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
  const arc = (a1, a2, rad) => { const [x, y] = pt(a2, rad); return `A${rad} ${rad} 0 ${(a2 - a1) > Math.PI ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)}`; };
  let angle = -Math.PI / 2;
  const span = {}, next = {};
  dims.forEach(([id]) => { span[id] = [angle, angle + ends[id] * slot * k]; next[id] = angle; angle += (ends[id] * slot + gap) * k; });
  const take = id => { const a = next[id]; next[id] += slot * k; return [a, a + slot * k]; };
  const color = Object.fromEntries(dims.map(d => [d[0], d[3]]));
  const ribbons = scenarios.map(([a, b], i) => {
    const [a1, a2] = take(a), [b1, b2] = take(b);
    const p = (ang) => pt(ang, r - 2).map(v => v.toFixed(1)).join(' ');
    const d = `M${p(a1)} ${arc(a1, a2, r - 2)} Q${cx} ${cy} ${p(b1)} ${arc(b1, b2, r - 2)} Q${cx} ${cy} ${p(a1)}Z`;
    // the number sits at the origin end of the chord, so chords never stack their labels
    const [lx, ly] = pt((a1 + a2) / 2, r - 20);
    return `<path d="${d}" fill="${color[a]}" fill-opacity=".55" stroke="${color[a]}" stroke-width="1"/>
    <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="12" fill="${C.sea}" stroke="${C.sand}"/>${text(lx.toFixed(1), (ly + 5).toFixed(1), String(i + 1), { size: 14 })}`;
  }).join('\n  ');
  const arcs = dims.map(([id, name, sub, col]) => {
    const [a1, a2] = span[id], mid = (a1 + a2) / 2;
    const [x1, y1] = pt(a1, r), [x2, y2] = pt(a2, r), [x3, y3] = pt(a2, r + rw), [x4, y4] = pt(a1, r + rw);
    const [tx, ty] = pt(mid, r + rw + 26);
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${(a2 - a1) > Math.PI ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L${x3.toFixed(1)} ${y3.toFixed(1)} A${r + rw} ${r + rw} 0 ${(a2 - a1) > Math.PI ? 1 : 0} 0 ${x4.toFixed(1)} ${y4.toFixed(1)}Z" fill="${col}"/>
    ${text(tx.toFixed(1), ty.toFixed(1), name, { size: 18, fill: C.sand, spacing: 1 })}${text(tx.toFixed(1), (ty + 17).toFixed(1), sub, { size: 13, fill: C.muted, italic: true })}`;
  }).join('\n  ');
  const legend = scenarios.map(([a, b, q], i) => `<circle cx="640" cy="${120 + i * 62}" r="12" fill="${C.sea}" stroke="${C.sand}"/>${text(640, 125 + i * 62, String(i + 1), { size: 14 })}
    ${text(664, 117 + i * 62, q, { size: 17, anchor: 'start' })}${text(664, 137 + i * 62, `${dims.find(d => d[0] === a)[1]} \u2192 ${dims.find(d => d[0] === b)[1]}`, { size: 13, fill: C.muted, anchor: 'start', italic: true })}`).join('\n  ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 640" width="1100" height="640" role="img" aria-label="A chord diagram: five dimensions of one architecture dataset (model, decisions, radar, time, journeys) and one chord per question that crosses them">
  <rect width="1100" height="640" fill="${C.sea}"/>
  ${ribbons}
  ${arcs}
  ${text(640, 58, 'One dataset, one chord per question', { size: 22, fill: C.sand, anchor: 'start', spacing: 1 })}
  ${text(640, 82, 'Colour and number mark where the question starts', { size: 14, fill: C.muted, anchor: 'start', italic: true })}
  ${legend}
</svg>`;
  write('the-blank-page-problem', 'dimensions-chord.svg', svg);
}

// Brand journey: the seven steps, from chord rings to the final mark.
{
  const cell = 200;
  const floors = fill => [-50, -26, -2, 22].map(y => `<rect x="-18" y="${y}" width="36" height="24" fill="${fill}"/>`).join('');
  const gapped = () => [-50, -26, -2, 22].map(y => `<rect x="-18" y="${y + 1}" width="36" height="22" fill="${C.ink}"/>`).join('');
  const windows = () => [[C.azure, -42], [C.gules, -18], [C.vert, 6]]
    .map(([c, y]) => `<path d="M-6 ${y}H6V${y + 8}Q6 ${y + 14} 0 ${y + 16}Q-6 ${y + 14} -6 ${y + 8}Z" fill="${c}"/>`).join('');
  const glyphs = [
    () => `<g fill="none" stroke="${C.sand}" stroke-width="3"><circle r="42"/><circle r="26"/><path d="M-60 0H60M0 -60V60M-42 -42L42 42M42 -42L-42 42" stroke-width="1.5"/></g>`,
    () => `<g>${floors(C.sand)}</g>`,
    () => `<g>${floors(C.ink)}</g>`,
    () => `<g>${floors(C.ink)}${windows()}</g>`,
    () => `<g>${gapped()}${windows()}</g>`,
    () => `<g><path d="M-18 -50L0 -72L18 -50Z" fill="${C.tenne}"/><path d="M0 -72L18 -50H0Z" fill="${C.murrey}"/>${gapped()}${windows()}</g>`,
    () => `<g><clipPath id="s"><path d="M-44 -50H44V-8Q44 30 0 50Q-44 30 -44 -8Z"/></clipPath><g clip-path="url(#s)"><path d="M-44 -50H0V0H-44Z M0 0H44V50H0Z" fill="${C.tenne}"/><path d="M0 -50H44V0H0Z M-44 0H0V50H-44Z" fill="${C.murrey}"/><path d="M-12 -50L0 -66L12 -50V50H-12Z" fill="${C.ink}" opacity=".92"/></g><path d="M-44 -50H44V-8Q44 30 0 50Q-44 30 -44 -8Z" fill="none" stroke="${C.sand}" stroke-width="3"/></g>`,
  ];
  const labels = ['Rings and poles', 'A tower in the letters', 'Ivory', 'Shield windows', 'Hairline gaps', 'Prism roof', 'The shield mark'];
  const cells = glyphs.map((fn, i) => {
    const cx = i * cell + cell / 2;
    return `<g>
    <rect x="${i * cell + 8}" y="16" width="${cell - 16}" height="208" rx="6" fill="${C.sea2}" stroke="${i === 6 ? C.tenne : C.sand}" stroke-opacity="${i === 6 ? 1 : .35}" stroke-width="${i === 6 ? 2 : 1}"/>
    <g transform="translate(${cx} 122)">${fn()}</g>
    ${text(cx, 44, String(i + 1), { size: 16, fill: C.tenne, spacing: 2 })}
    ${text(cx, 208, labels[i], { size: 15, fill: C.sand })}
  </g>`;
  }).join('\n  ');
  const arrows = Array.from({ length: 6 }, (_, i) => `<path d="M${(i + 1) * cell - 8} 106l10 6l-10 6z" fill="${C.sand}"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cell * 7} 240" width="${cell * 7}" height="240" role="img" aria-label="Seven steps from the chord-ring crest to the shield mark">
  <rect width="${cell * 7}" height="240" fill="${C.sea}"/>
  ${cells}
  ${arrows}
</svg>`;
  write('the-ivory-tower-turned-inside-out', 'journey.svg', svg);
}

// Final brand: wordmark and mark composed from the shipped brand files, ids namespaced to avoid clashes.
{
  const place = (file, x, y, w, h, tag) => fs.readFileSync(path.join(brand, file), 'utf8')
    .replace(/<\?xml[^>]*\?>/, '')
    .replace(/<svg\b[^>]*>/, open => open.replace(/\s(width|height|x|y)="[^"]*"/g, '').replace('<svg', `<svg x="${x}" y="${y}" width="${w}" height="${h}"`))
    .replace(/\bid="([^"]+)"/g, `id="${tag}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${tag}-$1)`)
    .replace(/href="#([^"]+)"/g, `href="#${tag}-$1"`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 260" width="1000" height="260" role="img" aria-label="The Heraldry wordmark and shield mark on the dark map">
  <rect width="1000" height="260" fill="${C.sea}"/>
  ${place('wordmark.svg', 60, 38, 660, 184, 'wm')}
  ${place('mark.svg', 770, 15, 190, 190, 'mk')}
</svg>`;
  write('the-ivory-tower-turned-inside-out', 'wordmark.svg', svg);
}

// Master class agenda as a full-day timeline in two swimlanes (morning, afternoon):
// one bar per block on a shared minute scale, labels alternate above and below.
{
  const kinds = { talk: C.azure, demo: C.vert, exercise: C.tenne, discussion: C.gules, break: '#4a4a3c' };
  const lanes = [
    { name: 'Morning · explore the land', clock: [9, 0], blocks: [
      [25, 'Why the blank page matters', 'talk · chapters 1–3', 'talk'],
      [30, 'The land', 'demo · chapters 4–5', 'demo'],
      [35, 'Hierarchy, routes, terrains', 'demo and pairs · chapters 6–8', 'demo'],
      [15, 'Break', '', 'break'],
      [30, 'Memory', 'decisions, radar, federation · chapters 9–11', 'demo'],
      [30, 'Stories', 'campaigns, progress, time · chapters 12–14', 'demo'],
      [45, 'First exercises', 'first jump, chain of reasoning', 'exercise'],
    ] },
    { name: 'Afternoon · practise the trade, with agents', clock: [13, 30], blocks: [
      [40, 'Feeding the agents', 'talk and demo · chapter 16', 'talk'],
      [40, 'Harvesting with agents', 'demo · chapter 17', 'demo'],
      [15, 'Break', '', 'break'],
      [75, 'Practice', 'map your own system, with your crew', 'exercise'],
      [30, 'Teaching with the map', 'talk · chapter 15', 'talk'],
      [25, 'Debrief', 'discussion', 'discussion'],
    ] },
  ];
  const W = 1200, laneH = 300, x0 = 50, x1 = 1150, total = 225, H = laneH * 2 + 40;
  const px = m => x0 + (x1 - x0) * m / total;
  const clock = ([h, m], add) => { const t = h * 60 + m + add; return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const drawLane = (lane, oy) => {
    const barY = oy + 138, barH = 50;
    const starts = lane.blocks.map((_, i) => lane.blocks.slice(0, i).reduce((s, b) => s + b[0], 0));
    const bars = lane.blocks.map(([len, , , kind], i) =>
      `<rect x="${px(starts[i]).toFixed(1)}" y="${barY}" width="${(px(starts[i] + len) - px(starts[i]) - 3).toFixed(1)}" height="${barH}" rx="4" fill="${kinds[kind]}"${kind === 'break' ? ` stroke="${C.sand}" stroke-dasharray="5 4"` : ''}/>`).join('\n  ');
    const labels = lane.blocks.map(([len, title, sub], i) => {
      const mid = px(starts[i] + len / 2), cx = Math.min(Math.max(mid, 150), W - 150);
      const up = i % 2 === 0, ty = oy + (up ? 56 : 240);
      return `<path d="M${mid.toFixed(1)} ${up ? barY : barY + barH}V${up ? oy + 108 : oy + 218}" stroke="${C.sand}" stroke-width="1" opacity=".6"/>
  ${text(cx.toFixed(1), ty, clock(lane.clock, starts[i]), { size: 15, fill: C.sand, spacing: 2 })}
  ${text(cx.toFixed(1), ty + 22, title, { size: 20 })}
  ${sub ? text(cx.toFixed(1), ty + 42, sub, { size: 14, fill: C.muted, italic: true }) : ''}`;
    }).join('\n  ');
    return `${text(x0, oy + 24, lane.name, { size: 18, fill: C.sand, anchor: 'start', spacing: 1 })}
  ${bars}
  ${labels}`;
  };
  const legend = Object.entries(kinds).map(([k, col], i) => `<rect x="${x0 + i * 130}" y="${H - 30}" width="14" height="14" rx="3" fill="${col}"/>${text(x0 + i * 130 + 22, H - 18, k, { size: 14, fill: C.muted, anchor: 'start' })}`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Master class timeline: two swimlanes, a morning and an afternoon, over one full day with a lunch break between">
  <rect width="${W}" height="${H}" fill="${C.sea}"/>
  ${drawLane(lanes[0], 0)}
  <path d="M${x0} ${laneH - 4}H${x1}" stroke="${C.sand}" stroke-opacity=".35" stroke-dasharray="3 6"/>
  ${text(W / 2, laneH + 12, '12:30 – 13:30 · lunch', { size: 14, fill: C.muted, italic: true })}
  ${drawLane(lanes[1], laneH + 8)}
  ${legend}
</svg>`;
  fs.writeFileSync(path.resolve(here, '../../content/masterclass/agenda.svg'), svg);
  console.log('wrote masterclass agenda.svg');
}

