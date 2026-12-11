// Pain-point infographics for "The blank page problem": one per silo (Structurizr, ADRs, radar).
// Usage: node pains.mjs   (run from this folder)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const post = path.resolve(here, '../../content/posts/the-blank-page-problem');
const accents = ['#244f9e', '#c8651b', '#b99d62', '#a3212b', '#2f7a3b', '#8c2358'];

const sheets = {
  'structurizr-pains.svg': {
    label: 'Six reasons a Structurizr model is hard to walk through',
    title: 'Structurizr: a sound source, a hard land to travel',
    sub: 'What we love stays. What we miss is the way from one dimension to the next.',
    cards: [
      ['A view is a poster', ['Zoom, pan, lose your bearings,', 'then open another view to go on.', 'Nothing leads you from one to the', 'next.']],
      ['One view, one question', ['Each new question asks for a new', 'view, drawn, laid out and kept up', 'to date by hand as the model', 'grows.']],
      ['Static themes', ['Colours, shapes and icons are', 'styled by hand, one workspace at', 'a time. Brand drifts, and the', 'style says nothing about the data.']],
      ['Decisions sit apart', ['ADRs open in their own tab, not', 'on the diagram they shaped. You', 'cannot ask what a decision', 'touched, or what is still affected.']],
      ['No radar, no time', ['How mature is the technology of', 'a container? How did the model', 'evolve? Neither lives in the', 'model. Git holds the answer.']],
      ['Systems stay apart', ['One workspace per system.', 'Stitching them into a landscape,', 'with shared people and styles, is', 'left to you.']],
    ],
    keep: ['A text model', 'One source of truth', 'Diffs in git', 'Many views, one DSL'],
    closing: 'Heraldry reads the same DSL and adds the missing paths.',
  },
  'adr-pains.svg': {
    label: 'Six reasons a folder of ADRs is hard to follow',
    title: 'ADRs: a fine habit, a hard chain to follow',
    sub: 'What we love stays. What we miss is the link between a decision and the rest.',
    cards: [
      ['A folder of files', ['Each decision is one markdown file', 'among many. The number gives the', 'order, not the meaning, so the', 'big picture is yours to rebuild.']],
      ['Chains read in sequence', ['To follow a decision you jump from', 'file to file, holding supersession', 'in your head. Nothing shows the', 'chain at a glance.']],
      ['Blind to the model', ['The ADR knows which elements it', 'touched. The model does not. You', 'cannot go from a container to the', 'decisions that shaped it.']],
      ['Impact stays implicit', ['Which elements are still affected?', 'Which decisions went stale? You', 'learn it by reading, and only', 'if you think to ask.']],
      ['Time hides in the text', ['Proposed, accepted, superseded:', 'the dates sit in the prose. There', 'is no timeline of how the', 'architecture was shaped.']],
      ['Deaf to the radar', ['A decision picks technologies, and', 'the radar never hears of it. You', 'cannot tell it chose something we', 'now hold.']],
    ],
    keep: ['Short and readable', 'Context and consequences', 'Versioned with the code', 'Written by the team'],
    closing: 'Heraldry places every decision on the model and in time.',
  },
  'decisions-cards.svg': {
    post: 'a-cartographers-toolkit',
    label: 'Six questions Heraldry helps answer',
    title: 'Questions Heraldry helps you settle',
    sub: 'Each one used to cost a project. Now it costs a click.',
    keepTitle: 'Every answer is',
    cards: [
      ['Relationships tangled?', ['Take the chord. Fold an arc, scope', 'it to one subtree, and dynamic', 'filters thin the ring while the', 'hierarchy stays in view.']],
      ['What breaks if this changes?', ['Blast radius from one click: who', 'calls it, who it calls, and which', 'journeys cross it. No hunting', 'through views.']],
      ['Is our technology sound?', ['Filter the radar by ring or tag,', 'open an entry, and jump to the', 'containers that use it. Drift', 'shows before it hurts.']],
      ['Why is it this way?', ['The timeline sets each decision on', 'its element and in time. Follow', 'supersession without opening a', 'single file.']],
      ['Local or Remote?', ['Deployments side by side: terrains', 'in the world, sectors in the', 'sunburst. See what moves, what', 'grows, what is missing.']],
      ['Where do I start?', ['A royal progress walks a newcomer', 'through every system: shield,', 'technologies, who it serves.', 'Built from the model.']],
    ],
    keep: ['One click away', 'Filtered, not drowned', 'Linked both ways', 'Built from the model'],
    closing: 'Reduce what you see, never where you are.',
  },
  'agent-pains.svg': {
    post: 'feeding-the-agents',
    label: 'Six reasons agents struggle with slides, diagrams and snapshots',
    title: 'What agents choke on',
    sub: 'Made for human eyes, so an agent has to guess.',
    keepTitle: 'What structured text gives them',
    cards: [
      ['Unstructured', ['A box on a slide has no identity,', 'and an arrow has no meaning', 'beyond its pixels. Nothing is', 'there to look up.']],
      ['Heterogeneous', ['Every deck invents its own legend,', 'its own colours, its own words.', 'No two sources agree on what', 'a shape stands for.']],
      ['Semanticless', ['Nothing says a rectangle is a', 'system and not a team, or that', 'a line is a call and not a', 'wish.']],
      ['Frozen', ['A snapshot is as old as the day it', 'was pasted. Nobody can tell', 'whether it still matches the', 'system it shows.']],
      ['Inference, not reading', ['Even as agents level up, starting', 'from an image means inferring.', 'Inference is a roll of the dice,', 'lucky or not, never deterministic.']],
      ['No way to verify', ['A guess drawn from pixels leaves', 'nothing to check against. It is', 'delivered with confidence, and', 'a wrong answer looks the same.']],
    ],
    keep: ['Named elements', 'Explicit links', 'Same shape every time', 'Versioned in Git'],
    closing: 'Read, do not guess: the same question gets the same answer.',
  },
  'radar-pains.svg': {
    label: 'Six reasons a tech radar stays cut off from the architecture',
    title: 'The radar: a clear picture, a lonely one',
    sub: 'What we love stays. What we miss is a link we can follow or correlate.',
    cards: [
      ['A life of its own', ['The radar lives in its own page or', 'tool, apart from the model and the', 'decisions. Each is right on its', 'own, none refers to the others.']],
      ['Who uses this?', ['The model says which container runs', 'which technology. The radar cannot', 'answer. Correlating the two is a', 'manual chore.']],
      ['Drift goes unseen', ['Done now and then, then forgotten.', 'A technology moves to hold, and', 'no one flags the containers still', 'built on it.']],
      ['Moves lose their story', ['A blip moved from trial to adopt.', 'When, and why? Each edition is a', 'snapshot; the journey between', 'them is left out.']],
      ['Decisions out of sight', ['Why did we adopt this? The ADR that', 'chose it sits in another folder,', 'with no path from the blip to', 'the decision.']],
      ['Says what, not where', ['A blip tells you what to think. It', 'cannot show where to act: which', 'systems, which teams, which work', 'a hold technology puts at risk.']],
    ],
    keep: ['A shared vocabulary', 'Four rings, four quadrants', 'Maturity at a glance', 'Easy to discuss together'],
    closing: 'Heraldry turns technologies into facilities of the land, linked to who uses them.',
  },
};

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function render(s) {
  const card = ([h, lines], i) => {
    const x = 40 + (i % 3) * 350, y = 116 + Math.floor(i / 3) * 210, a = accents[i];
    const n = i + 1;
    return `  <g>
    <rect x="${x}" y="${y}" width="320" height="190" rx="6" fill="#11262d" stroke="${a}" stroke-opacity=".65"/>
    <rect x="${x}" y="${y}" width="320" height="6" rx="3" fill="${a}"/>
    <circle cx="${x + 32}" cy="${y + 42}" r="14" fill="#0c1a1f" stroke="#b99d62"/><text x="${x + 32}" y="${y + 47}" text-anchor="middle" class="n">${n}</text>
    <text x="${x + 58}" y="${y + 48}" class="h">${esc(h)}</text>
${lines.map((l, k) => `    <text x="${x + 24}" y="${y + 88 + k * 22}" class="t">${esc(l)}</text>`).join('\n')}
  </g>`;
  };
  const kx = [168, 423, 678, 933];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 700" width="1100" height="700" role="img" aria-label="${esc(s.label)}: ${s.cards.map(c => esc(c[0])).join(', ')}.   ${s.keepTitle ?? 'What we keep'}: ${s.keep.map(esc).join(', ')}.">
  <style>
    text { font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif; }
    .title { font-size: 26px; fill: #b99d62; letter-spacing: 1px; }
    .sub { font-size: 15px; fill: #b8b39b; font-style: italic; }
    .h { font-size: 19px; fill: #fffff0; }
    .t { font-size: 15px; fill: #b8b39b; }
    .n { font-size: 14px; fill: #fffff0; }
    .keep { font-size: 17px; fill: #fffff0; }
  </style>
  <rect width="1100" height="700" fill="#0c1a1f"/>

  <text x="550" y="58" text-anchor="middle" class="title">${esc(s.title)}</text>
  <text x="550" y="84" text-anchor="middle" class="sub">${esc(s.sub)}</text>

${s.cards.map(card).join('\n\n')}

  <line x1="40" y1="552" x2="1060" y2="552" stroke="#b99d62" stroke-opacity=".5"/>
  <text x="550" y="588" text-anchor="middle" class="title" style="font-size:20px">${esc(s.keepTitle ?? 'What we keep')}</text>
  <g class="keep" text-anchor="middle">
${s.keep.map((k, i) => `    <text x="${kx[i]}" y="630">${esc(k)}</text>`).join('\n')}
  </g>
  <g fill="#b99d62">
${[295, 550, 805].map(x => `    <circle cx="${x}" cy="624" r="3"/>`).join('\n')}
  </g>
  <text x="550" y="670" text-anchor="middle" class="sub">${esc(s.closing)}</text>
</svg>
`;
}

for (const [file, s] of Object.entries(sheets)) {
  fs.writeFileSync(path.join(path.resolve(post, '..', s.post ?? path.basename(post)), file), render(s));
  console.log('wrote', file);
}
