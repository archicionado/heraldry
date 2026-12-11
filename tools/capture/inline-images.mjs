// Embeds remote <image href="https://…"> files as data URIs, so an exported SVG still shows its icons
// when it is loaded through <img> (browsers block external resources there).
// Usage: node inline-images.mjs file.svg [more.svg …]
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export async function inlineImages(file) {
  let text = fs.readFileSync(file, 'utf8');
  const urls = [...new Set([...text.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(m => m[1]))];
  for (const url of urls) {
    const res = await fetch(url);
    if (!res.ok) { console.warn('skip', url, res.status); continue; }
    const type = res.headers.get('content-type')?.split(';')[0] ?? 'image/png';
    const data = Buffer.from(await res.arrayBuffer()).toString('base64');
    text = text.split(`href="${url}"`).join(`href="data:${type};base64,${data}"`);
  }
  fs.writeFileSync(file, text);
  console.log('inlined', urls.length, 'images in', file);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const f of process.argv.slice(2)) await inlineImages(f);
}
