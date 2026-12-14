---
title: "Reading the land"
summary: "The library, focus, deep links, and two ways to read the same land: architect and engineer."
weight: 5
paths: ["teacher", "engineer"]
series: true
view: "navigation"
date: 2026-11-24
tags: ["navigation", "library", "focus"]
---
A map is only as good as its way in. Heraldry opens on a **library**: a gallery of workspaces, one card each. Import the Pantheon folder and you get a single card: the landscape. Its systems are ingested by the umbrella, so they are not offered on their own, and the one land contains them all. Pick the card and the land rises. A system can also be loaded by itself, by adding its own `workspace.dsl`: handy to explore Olympus alone, as a land of its own rather than a piece of the ecosystem.

{{< visual src="library.png" caption="The library after importing Pantheon: one card, the landscape, which holds every system." >}}

{{< insight >}}
The same data should be reachable from **either end**. Architects usually start at the top and work down; engineers start at the bottom and work up. But your mileage may vary, and in the end it is up to you: use Heraldry in whatever way suits the challenge of the day. The engine should not favour either path.
{{< /insight >}}

## Three tabs, three kinds of knowledge

The left panel is organised by the kind of thing you look for:

- **Realm**: the bodies, meaning the systems, containers and components as a tree.
- **Chronicle**: the decisions, as scrolls (ADRs).
- **Guild**: the technologies, as guild halls (radar entries).

Selecting anything in any tab focuses it in the land and fills the right panel with its metadata, tags, and linked scrolls. That is the cross-dimension jump from [chapter 1]({{< relref "the-blank-page-problem" >}}), in one click.

{{< visual src="focus.png" caption="Focusing a province: its citadels, metadata and the scrolls that mention it." >}}

## Two reading paths

| | Architect | Engineer |
|---|---|---|
| Start | landscape, systems (azure) | one component (vert) |
| Move | zoom in on what matters | climb through its container to systems |
| Ask | what depends on what? what did we decide? | where does this run? who calls it? |
| Tool | chord, timeline, compare | focus, routes, guild halls |

Both end in the same place: the element, its relationships, its decisions, its technology.

## Controls that respect memory

- **▲ up** goes to the parent, **⌂ home** to the landscape, **✦ legend** explains every symbol.
- Layers (routes, caravans, banners, scrolls, guilds) toggle independently.
- Every workspace has its own URL, so a land can be shared and revisited. Links to a single element or view are not there yet.
- Every 2D view has the same header: its title, then **SVG** (export), **?** (a short how-to for that view) and **✕** (close) on the right.

{{< visual src="navigation.webm" kind="clip" caption="From the landscape down to a component and back up." >}}

{{< takeaway >}}
Design the model for two readers who walk in opposite directions, and give both the same signs.
{{< /takeaway >}}
