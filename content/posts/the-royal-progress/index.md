---
title: "The royal progress"
summary: "How a simple tour can replace the narrator."
weight: 14
paths: ["teacher"]
deeper: ["engineer"]
series: true
view: "story mode"
date: 2026-11-24
tags: ["story", "onboarding", "tour"]
---
Every system walkthrough needs a narrator, and the narrator is never available when a new joiner arrives. The **royal progress** is a tour that tells the story without them.

{{< visual src="progress.png" caption="The royal progress: one parchment plate per system over the dimmed map." >}}

{{< insight >}}
A narrator mostly does three things: **name** what you see, **say what it is for**, **point to what it touches**. Plates can do all three.
{{< /insight >}}

## How it works

Press *Begin the royal progress*. The map dims and a carousel of large parchment plates appears, one per top-level system. Each plate has:

- a real thumbnail of the province, captured from the 3D scene;
- its shield and description, and its technologies;
- **Serves** and **Relies on** neighbours, clickable to jump to their plate.

Navigate with the dots, plates or ←/→. **Esc** returns to the map. The overlay swallows pointer events, so the map behind stays inert.

## Why not a scripted tour?

Our first design had a separate Markdown-driven story player. It duplicated the royal progress and rotted when the model changed. The plates are **derived from the model**, so they cannot drift.

## When to use it

| Audience | Use |
|---|---|
| New joiner | first day, 5 minutes, self-service |
| Stakeholder | a landscape tour before a review |
| Teacher | warm-up before the exercises |

{{< visual src="progress-clip.webm" kind="clip" caption="Walking the realm plate by plate." >}}

{{< takeaway >}}
Generate the tour from the model. A story that cannot go stale is a story people trust.
{{< /takeaway >}}
