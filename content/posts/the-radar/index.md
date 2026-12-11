---
title: "The radar"
summary: "Technologies as guild halls: a radar that lives inside the model."
weight: 11
paths: ["architect", "engineer"]
series: true
view: "radar"
date: 2026-11-24
tags: ["radar", "technology", "guild"]
---
A tech radar usually stands apart from the architecture, so correlating the two is a chore. In Heraldry the radar is a **view of the same land**: technologies are guild halls, each on a ring.

{{< visual src="radar.svg" kind="export" caption="The radar of the pantheon: four quadrants, four rings. RabbitMQ is selected: the arrows trace its journey through the editions, from Assess (2026-03) to Trial (2026-06) to Adopt (2026-07) and now Hold." >}}

{{< insight >}}
A radar is a **policy** (adopt, trial, assess, hold). When it is linked to the model, you can ask *where do we actually use something we put on hold?*
{{< /insight >}}

## Reading the rings

| Ring | Shield | Meaning |
|---|---|---|
| Adopt | <svg viewBox="0 0 16 18" width="28" height="32" role="img" aria-label="adopt shield"><defs><clipPath id="rs-adopt"><path d="M2 2 H14 V9 C14 13 11 16 8 17 C5 16 2 13 2 9 Z"/></clipPath></defs><path d="M2 2 H14 V9 C14 13 11 16 8 17 C5 16 2 13 2 9 Z" fill="#4a4050"/><rect x="0" y="2" width="16" height="18" fill="#ef8d22" clip-path="url(#rs-adopt)"/><path d="M2 2 H14 V9 C14 13 11 16 8 17 C5 16 2 13 2 9 Z" fill="none" stroke="#ef8d22" stroke-width="1.5"/></svg> | proven here, the default for new work |
| Trial | <svg viewBox="0 0 16 18" width="28" height="32" role="img" aria-label="trial shield"><defs><clipPath id="rs-trial"><path d="M2 2 H14 V9 C14 13 11 16 8 17 C5 16 2 13 2 9 Z"/></clipPath></defs><path d="M2 2 H14 V9 C14 13 11 16 8 17 C5 16 2 13 2 9 Z" fill="#4a4050"/><rect x="0" y="7.44" width="16" height="18" fill="#ef8d22" clip-path="url(#rs-trial)"/><path d="M2 2 H14 V9 C14 13 11 16 8 17 C5 16 2 13 2 9 Z" fill="none" stroke="#ef8d22" stroke-width="1.5"/></svg> | ready to use with guidance; try it on low-risk work |
| Assess | <svg viewBox="0 0 16 18" width="28" height="32" role="img" aria-label="assess shield"><defs><clipPath id="rs-assess"><path d="M2 2 H14 V9 C14 13 11 16 8 17 C5 16 2 13 2 9 Z"/></clipPath></defs><path d="M2 2 H14 V9 C14 13 11 16 8 17 C5 16 2 13 2 9 Z" fill="#4a4050"/><rect x="0" y="12.72" width="16" height="18" fill="#ef8d22" clip-path="url(#rs-assess)"/><path d="M2 2 H14 V9 C14 13 11 16 8 17 C5 16 2 13 2 9 Z" fill="none" stroke="#ef8d22" stroke-width="1.5"/></svg> | promising; explore it with a spike |
| Hold | <svg viewBox="0 0 16 18" width="28" height="32" role="img" aria-label="hold shield"><defs><clipPath id="rs-hold"><path d="M2 2 H14 V9 C14 13 11 16 8 17 C5 16 2 13 2 9 Z"/></clipPath></defs><path d="M2 2 H14 V9 C14 13 11 16 8 17 C5 16 2 13 2 9 Z" fill="#4a4050"/><path d="M2 2 H14 V9 C14 13 11 16 8 17 C5 16 2 13 2 9 Z" fill="none" stroke="#ef8d22" stroke-width="1.5"/><path d="M3 4 L13 14" stroke="#9a8f86" stroke-width="2"/></svg> | do not start new work with it |

The shield is drawn in the quadrant colour (orange here) and filled up to the ring: full for adopt, empty and struck through for hold. Quadrants group the entries: staples, security and compliance, platforms and operations, tools and patterns.

## Filters, not clutter

Filter by ring or quadrant and the others dim. Open an entry and you see **which elements use it**, because the model declares its technologies. From a *hold* entry you can jump straight to the containers affected.

{{< visual src="radar-filter.webm" kind="clip" caption="Filter by tag, then open an entry to see its journey and the teams that use it." >}}

## A timeline per entry

Every entry has a history: when it was assessed, when it moved to trial, when it was adopted, or when it was held back. The journey lists each edition with its ring, and on the radar the selected blip leaves a trail of arrows through every ring it has crossed.

{{< insight >}}
Decisions and the radar point at each other. An ADR lists the guild halls it concerns, and a radar entry lists the ADRs that declare it, so you can go both ways.
{{< /insight >}}

## From a decision to the radar, and back

Open a chronicle scroll and, next to the elements it concerns, you find **the guilds it names**, each with its heraldic shield. One click takes you to that radar entry.

{{< visual src="adr-to-radar.png" caption="An ADR about Hecate names Keycloak: its panel lists the guild, one click away." >}}

Go the other way and the radar entry shows **the scrolls that concern it**, as a vertical timeline in the spirit of a git history, newest first. Each circle takes the status colour of its decision. When a decision was superseded, an arc beside the axis runs from it to the decision that replaced it, so the chain of reasoning reads at a glance.

{{< visual src="radar-to-adr.png" caption="Keycloak and its decisions. The dashed circle is a superseded ADR; the arc leads to the one that replaced it." >}}

The match is declared, not guessed: an ADR concerns a technology when its front matter lists it under `technologies`; the prose is never read. The two pillars still keep separate timelines; a shared time axis is a next step.

{{< takeaway >}}
Link the radar to the model and the decisions and it stops being a poster and becomes an audit tool.
{{< /takeaway >}}
