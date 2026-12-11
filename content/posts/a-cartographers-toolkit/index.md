---
title: "A cartographer's toolkit"
summary: "The vision in four principles: correlate, explore, brand, decide."
weight: 2
paths: []
deeper: ["architect", "teacher"]
series: true
view: "vision"
date: 2026-11-24
tags: ["vision", "principles", "cartography"]
---
A cartographer does not draw everything. They choose a scale, a projection and a legend, then let the reader do the rest. That is the stance we took: Heraldry is **a map-making toolkit for architecture**, with four principles.

{{< insight >}}
A good map is a promise: *you can find your way with this*. Every feature must keep that promise at every zoom level.
{{< /insight >}}

## 1. Aggregate and correlate

Sources stay where they are, in whatever layout your repository uses. What matters is the format, not the naming: the C4 model as Structurizr DSL, ADRs following a [reader-first template](https://archicionado.com/p/architecture-advice-process/#adr---reader-first), and tech radar entries with frontmatter metadata plus a companion story. Heraldry reads them, links them (an ADR mentions a container, a container uses a technology, a technology sits on a ring) and presents one graph.

Think of telemetry. Logs, metrics and traces are each useful alone, and they shine when **correlated** through shared identifiers. Our three pillars are the **model**, the **decisions** and the **radar**, and the shared identifiers are the **element** of the model and the **technology**. From a decision you reach the elements it concerns and the technologies it names. From a technology you reach the containers that use it and the decisions that mention it. The three pillars are linked in both directions.

## 2. Explore with infographics, not just boxes

Architecture has the discipline; infographics have the vocabulary. We pair them:

- the **3D world** for the model (a land with provinces, citadels and bastions),
- the **chord** for coupling (trade routes between elements),
- the **sunburst and compass** for composition and deployment comparison,
- the **timeline** for decisions, the **radar** for technologies,
- and the **heater shield**, which flies over every technology: in its quadrant's colour, filled up to its ring (full for *adopt*, empty and struck through for *hold*), so maturity reads at a glance.

{{< visual src="views-overview.png" caption="Same dataset, five lenses: world, chord, sunburst, timeline, radar." >}}

## 3. Iconic branding

A system is not a grey box. Each carries its colour, shape and icon from the DSL, and Heraldry mirrors them in the land: a database is not a mere grey box. A brand you recognise is a map you can read at a glance. The toolkit itself wears a mark, and its story is [chapter 3]({{< relref "the-ivory-tower-turned-inside-out" >}}).

{{< visual src="wordmark.svg" from="the-ivory-tower-turned-inside-out" kind="diagram" caption="The wordmark and the shield mark: a taste of chapter 3." >}}

## 4. Make decisions easier

Insight must surface, not hide in a menu: radar filters, side-by-side deployment comparison, blast radius from one click. The question is never *what can we draw?* but *what decision does this help us make?*

{{< visual src="decisions-cards.svg" kind="diagram" caption="Questions Heraldry helps you settle, each one a click away." >}}

## Mental load is the budget

Every view ships with a way to **reduce** what it shows: show/hide layers, scope a chord to one subtree, filter the radar by ring. Cartographers call it *generalisation*. We call it respect for the reader.

{{< visual src="layers.webm" kind="clip" caption="Toggling layers: routes, banners, scrolls, guilds." >}}

{{< takeaway >}}
Choose your four principles before choosing your tool. Ours: correlate, explore, brand, decide.
{{< /takeaway >}}

{{< sources >}}
- [The cartographer's trade]({{< relref "the-cartographers-trade" >}}): architects as map makers, not box drawers.
- [C4 model bootcamp](https://archicionado.github.io/c4-bootcamp/): one map, several zoom levels, one shared vocabulary.
{{< /sources >}}
