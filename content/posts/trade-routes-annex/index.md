---
title: "Annex: why a chord?"
summary: "Why the chord, and not a node-link, a matrix or a sankey."
date: 2026-11-26
prev: trade-routes
next: chord-lenses
tags: ["chord", "annex", "dataviz"]
---
Companion to [Trade routes]({{< relref "trade-routes" >}}). In the post we wrote that node-link diagrams, matrices and sankeys have their merits too, but that the chord fit our question best. This page makes that claim explicit.

**The question** Heraldry asks of relationships is: *who talks to whom, and how much, at the level I am looking at, and what happens when I go one level deeper?*

To compare fairly, the three alternatives below are drawn on the same data as the chord of the pantheon landscape: eleven relationships between the systems and the two personas (Psyche and Zeus). They are **illustrations drawn for this annex**, not views Heraldry ships.

For reference, the chord we picked:

{{< visual src="chord.svg" from="trade-routes" kind="export" caption="The coupling chord of the pantheon landscape." >}}

## 1. Node-link

{{< visual src="node-link.svg" kind="export" caption="Node-link diagram of the pantheon." >}}

**What it is good at.** It is the format everybody knows, it is the closest to the classic C4 box-and-arrow, and with eleven relationships it reads well. Direction is explicit, and the shape of a chain (Olympus to Moirai to Elysium to Asphodel) is easy to follow.

**Why it did not fit Heraldry.**

- **Position is arbitrary.** Here the layout is hand-placed. With 47 citadels and 109 routes nobody places it by hand, and a force layout moves nodes on every run, so the same landscape never looks the same twice.
- **It does not scale.** Edge crossings grow faster than nodes. In 3D we already have the hairball; in 2D it would simply be a flat one.
- **Drilling down changes the picture.** Unfolding a province into its citadels means redrawing a different graph, so you lose your bearings. In a chord the other arcs stay where they are and only the unfolded arc grows.
- **No aggregation.** Two systems linked by six routes get the same single line as two systems linked by one, or, if every route is drawn, the picture ends up as a noisy web.

## 2. Matrix

{{< visual src="matrix.svg" kind="export" caption="Adjacency matrix of the pantheon." >}}

**What it is good at.** It never has crossing lines, however dense the data gets, and it is the best format to spot clusters and to prove that something is *not* connected. Every pair has a cell, so nothing hides.

**Why it did not fit Heraldry.**

- **It is a lookup, not a picture.** To know who Olympus talks to you read a row, then match each cell to a column label. The eye does not find the answer, the finger does.
- **Mostly empty.** Architecture graphs are sparse. Eleven coloured cells out of eighty-one means most of the canvas says "nothing", and it grows with the square of the elements.
- **No sense of flow or chain.** Following Olympus to Moirai to Elysium to Asphodel means jumping between rows and columns.
- **Hard to present.** It is great for analysis, but it is not something you pin on a slide or point at in front of an audience, and we want the explorer to be shown as much as used.

## 3. Sankey

{{< visual src="sankey.svg" kind="export" caption="Sankey diagram of the pantheon." >}}

**What it is good at.** It makes quantity and direction visible at once: wide flows are heavy flows, and left to right gives a natural reading order for pipelines.

**Why it did not fit Heraldry.**

- **It assumes a flow.** A sankey wants a clear start, a clear end, and no cycles. Architecture is full of back and forth (a service calls another that answers, or calls back), and every cycle has to be broken or hidden to lay the diagram out.
- **The layout invents a story.** Layers are derived (here from the longest path), so Elysium sits "after" Moirai and Asphodel comes "last". That is a reading of the data the model never made.
- **Width means volume, and we have none.** The model says that a relationship exists, not how many bytes or calls it carries. Without a real quantity, the width is decoration. The chord's ribbon width means something we can compute: the number of aggregated relationships.
- **Same drill-down problem as the node-link.** Zooming one level down redraws the whole layered layout.

## What the chord brings

| | Node-link | Matrix | Sankey | Chord |
|---|---|---|---|---|
| Position is stable and meaningful | no | yes | no (derived) | yes (the ring) |
| Scales with relationships | poorly | well, but sparse | poorly | well |
| Reads without a lookup | yes | no | yes | yes |
| Handles cycles and back and forth | yes | yes | no | yes |
| Aggregates relationships | no | cell colour | by volume | ribbon width = count |
| Drilling down keeps your bearings | no | partly | no | yes: only the unfolded arc grows |
| Compact enough for a slide | no | yes | no (wide) | yes (round) |

In short: the node-link is the familiar answer that breaks first, the matrix is the honest answer that nobody wants to read, and the sankey is the elegant answer to a different question (volume through a pipeline). The chord is the one that keeps a **stable ring** you can scope, fold and unfold, which is exactly what our gestures need.

None of this makes the others wrong. If we had real traffic numbers, a sankey would deserve a second look; and for a pure "is there any link between these two?" audit, a matrix is hard to beat.
