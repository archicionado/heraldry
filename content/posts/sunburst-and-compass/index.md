---
title: "Sunburst and compass"
summary: "What a system is made of at a glance, and deployment terrains compared side by side."
weight: 9
paths: []
deeper: ["architect"]
series: true
view: "composition and deployment"
date: 2026-11-24
tags: ["sunburst", "deployment", "compare"]
---
Two questions sit under every architecture review: *what is it made of?* and *how does it differ where it runs?* The first is a hierarchy; the second is a comparison.

{{< insight >}}
Deployment views are **one theoretical model in different flavours**, as if the conditions had changed. A comparison should make differences pop and commonalities fade, or the other way round. Today the compass shows the terrains side by side with counts; emphasis modes are not part of the explorer yet.
{{< /insight >}}

## The sunburst: made of

Rings are C4 levels, wedges are elements, and a wedge's width follows the parts it contains. You see proportions and nesting in one picture, and the same fold and unfold gestures as the chord.

{{< visual src="sunburst.svg" kind="export" caption="SVG export of the two compared terrains (Tartarus: Local and Kubernetes), side by side: systems in the centre, containers and components outward." >}}

## Terrains: runs on

A DSL can define several deployment environments. Heraldry calls them **terrains** (Local, Kubernetes, and so on, at system or container level). Tick the ones you want and compare them.

{{< visual src="terrains.png" caption="Terrains picker: Local and Kubernetes, at system and container levels." >}}

## Compare: spotting the differences

Terrains are rendered side by side from the same model. You can:

- **read the counts**: the right panel lists every element of the compared terrains with its instance count per terrain (×1, ×2…) and a dash where it does not exist, so absences stand out;
- **follow one element everywhere**: selection is shared between the left tree, every compass and the right panel. Pick an element anywhere and you see where it stands in each terrain, or that it is absent. Each flavour has its own wedges and layout, so the same element does not sit at the same place in every compass; the shared selection is what lets you find it.

One **SVG** button in the header exports all the compared terrains at once, side by side and each under its title, ready for a slide.

{{< visual src="compare.png" caption="Local and Kubernetes side by side; the right panel counts each element per terrain and shows a dash where it is absent." >}}

## What it is for

Capacity reviews, migration plans, 'why does staging behave differently?' conversations. The diff stops being a table in a wiki and becomes a thing you *see*.

{{< takeaway >}}
Model once, deploy many, compare visually. If two environments differ, the map should show it before the incident does.
{{< /takeaway >}}

{{< sources >}}
- [Nadieh Bremer's Visual Cinnamon](https://www.visualcinnamon.com/): data visualisation as craft and storytelling.
- [The D3.js gallery](https://d3js.org/): a catalogue of ways to let data show its shape.
{{< /sources >}}
