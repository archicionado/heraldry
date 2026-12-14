---
title: "The land"
summary: "C4 as map layers: systems, containers and components become provinces, citadels and bastions."
weight: 4
paths: ["architect", "teacher", "engineer"]
series: true
view: "3D world"
date: 2026-11-24
tags: ["c4", "3d", "map"]
---
Open a Heraldry workspace and you do not get a diagram. You land on a chain of provinces for systems, with citadels for containers, bastions for components, and a web of routes between them. In the pantheon dataset, that means nine provinces, forty-seven citadels and thirty-four bastions.

{{< insight >}}
We did not invent the map metaphor, we went back to it. The C4 model was inspired by geographical maps: **levels of zoom, each consistent with the others** (see the [C4 bootcamp](https://archicionado.github.io/c4-bootcamp/docs/c4-model/)). Provinces, citadels and bastions keep that spirit, and spare us the "C" series, along with the overloaded word *container* in the age of Docker.
{{< /insight >}}

## The analogy, layer by layer

{{< glossary >}}
| Relationship | Route | a path with caravans carrying the traffic |
| Deployment | Terrain | the same land under another set of conditions |
| Dynamic view | Campaign | a journey you can play, pause and replay |
{{< /glossary >}}

A province is made of citadels, and a citadel of bastions. When the shape of a citadel matters, it comes in parentheses: *Citadel (Vault)* is a database, *Citadel (Harbour)* a queue, *Citadel (Cathedral)* a web UI.

{{< visual src="world.png" caption="The pantheon dataset as a land: provinces, routes and banners." >}}

## Shapes carry meaning

The DSL already says what things *are*: a database, a message queue, a CLI, a web UI. A good map uses symbols the eye reads before the label. So the engine mirrors the shape from the DSL, and the colour and icon from the branding, in the 3D object.

{{< visual src="shapes.png" caption="Different kinds of citadel: shapes mirror the DSL." >}}

## Palettes are lenses

The same land can be painted four ways: by **house** (brand colours), by **level** (azure, gules, vert), by **craft** (technology) or by **identity** (every element gets a colour of its own). They live in one menu in the header: the label shows the active palette, and hovering it unfolds the others. Below them sits a global **colour-blind** switch that re-paints whichever palette is active with colour-blind-safe hues, so you keep the meaning of the palette and lose nothing to accessibility. Switching palette changes the question you ask the map.

{{< visual src="palettes.webm" kind="clip" caption="Cycling the palettes on the same land." >}}

## The genesis

On entering a world, the land rises from the sea, province by province, with the name of each in turn. It is a few seconds of theatre, with a *Skip* button for the impatient. It sets the tone: this is a place, not a picture.

{{< takeaway >}}
When your notation already has zoom levels, the map metaphor is not decoration. It tells the reader how to move.
{{< /takeaway >}}
