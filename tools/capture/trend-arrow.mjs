// Makes the journey of the selected radar entry readable in a static export: a solid arrow between each edition, up to where it is now.
import fs from 'node:fs';

export function trendArrow(file) {
  let s = fs.readFileSync(file, 'utf8');
  s = s.replace(/<polyline points="([^"]+)" stroke="([^"]+)"[^>]*\/>/, (_, pts, color) => {
    const p = pts.trim().split(/\s+/).map(q => q.split(',').map(Number));
    const arrows = p.slice(1).map(([x1, y1], i) => {
      const [x0, y0] = p[i];
      const len = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / len, uy = (y1 - y0) / len;
      const sx = x0 + ux * 8, sy = y0 + uy * 8, ex = x1 - ux * 15, ey = y1 - uy * 15;
      return `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${color}" stroke-width="3" marker-end="url(#trend)"/>`;
    }).join('');
    return `<defs><marker id="trend" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker></defs>` + arrows;
  });
  s = s.replace(/(<circle cx="[^"]+" cy="[^"]+" r=")5(" stroke="[^"]+" fill="[^"]+" fill-opacity="1" stroke-opacity="1" stroke-width=")2px/g, '$17$23px');
  s = s.replace(/(<text x="[^"]+" y="[^"]+" text-anchor="middle" fill=")rgb\(43, 28, 14\)("[^>]*?)stroke-width="3px"([^>]*?)font-size="10px" font-weight="400"([^>]*>2026-\d\d<)/g, '$1#2b1c0e$2stroke-width="5px" paint-order="stroke"$3font-size="16px" font-weight="700"$4');
  fs.writeFileSync(file, s);
}
