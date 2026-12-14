---
title: "Lenses on the chord"
summary: "Elements, technologies or protocols for the arcs, and four colour lenses for the ribbons: one chord, many questions."
weight: 8
paths: []
deeper: ["architect", "engineer"]
series: true
view: "chord"
date: 2026-12-10
tags: ["chord", "protocols", "lenses", "colour"]
---
The [previous chapter]({{< relref "trade-routes" >}}) made the chord a tool for *scope*: what to keep, unfold or isolate. Two more controls change **what the chord says**. The first decides what the arcs are. The second decides what the colours mean. Neither removes a single ribbon.

## Elements, technologies or protocols

Three modes change **what the arcs are**, and with it the question the chord answers:

| Mode | Arcs are | Ribbons say | Side panel shows |
|---|---|---|---|
| **Elements** | the elements of the current level | who talks to whom | the selected element |
| **Technologies** | the technologies *of the elements* (.NET, PostgreSQL…) | how technologies talk to each other, derived from the model and never hand-written | the radar entries matching the selected technology |
| **Protocols** | the technologies *of the relationships* (HTTPS, AMQP, OIDC…) | which protocols meet at the same element: reached over one, reaching out over another | the radar entries matching the selected protocol |

The word *protocol* is deliberate: the technology of a relationship is a channel or a standard, and keeping it apart from the technology of an element avoids two meanings behind one label. Free text such as `HTTPS / JSON` or `REST over HTTPS` is split into tokens and aliased to one canonical name, and relationships without any get their own **(untyped)** arc, so the gaps in the model are visible too.

{{< visual from="trade-routes" src="chord-tech.svg" kind="export" caption="Technology chord: arcs are technologies, ribbons are the interactions between them." >}}

{{< visual from="trade-routes" src="chord-protocols.png" kind="screenshot" caption="Protocols: HTTPS, AMQP, SQL, NATS… each a coloured arc, with the untyped relationships gathered in their own arc." >}}

{{< visual from="trade-routes" src="chord-protocol-radar.png" kind="screenshot" caption="Click an arc and the right panel lists the matching radar entries: here the HTTPS ones, with their ring and quadrant." >}}

### Filter by protocol

In the Elements mode a **Protocol** row lists the protocols behind the ribbons you can currently see, with a count each. It is *dynamic*: with nothing selected it covers the whole picture, select an arc (or a direction) and it narrows to the protocols of the ribbons that remain. Pick one or several and only the matching ribbons stay lit, so questions like *what still goes over plain HTTP here?* are answered by the picture. The row hides itself when nothing is typed.

{{< visual from="trade-routes" src="chord-protocol-filter.png" kind="screenshot" caption="Athena Planner selected, protocol row narrowed to the two it really uses (AMQP, HTTPS); HTTPS picked, so only that ribbon stays lit." >}}


## One dataset, four lenses

The **by** menu in the header does not filter anything out: the ribbons, their widths and the arcs stay exactly where they are. What changes is **what colour says**. Same data, different questions, in the spirit of telemetry where one set of events is read through logs, metrics or traces. To show it, we unfolded **Olympus** and focused on it (Ctrl + double-click), so the arcs are its containers, here the citadels, plus the outsiders that call them.

{{< visual from="trade-routes" src="chord-lenses.svg" kind="export" caption="The citadels of Olympus, unfolded and focused, read through the lenses: by house, by level, by craft, by identity (the colour-blind variant comes from the global switch)." >}}

| Lens | Colour says | Question it answers |
|---|---|---|
| **By house** | the brand colour each element carries in the DSL | *Who is who?* Olympus keeps its blue, Psyche her green, Zeus his red: the map you recognise at a glance, and the one for slides. |
| **By level** | the kind of element, following the semantic C4 colours of the [C4 bootcamp](https://archicionado.github.io/c4-bootcamp/docs/convention/#color): persons in purple, provinces (systems) in azure, citadels (containers) in red, bastions (components) in vert | *What am I looking at?* Ribbons that stay in one hue stay between peers; one that changes hue crosses levels, such as a banner-bearer reaching a citadel. |
| **By craft** | the technology of the element | *What is it built with?* Citadels share a hue when they share a stack, and persons stay grey because they have none. It only speaks from the container level down, systems carry no technology. |
| **By identity** | nothing but itself: every element, at every level, gets its own colour | *Which ribbon goes where?* Ribbons take the colour of their source, so when two arcs of the same house or level would share a hue, identity keeps both ends of a ribbon distinguishable. |

The menu also holds a global **colour-blind** switch. It is not a lens of its own: it re-paints the active lens with colour-blind-safe hues, so *by level* stays *by level* and *by craft* stays *by craft*. The same chord is then safe to show in a room.

Two things make this more than cosmetics:

- **Position never moves.** Because the ring is stable, you can flip lens and compare the pictures like overlays on the same map; your eyes keep their bearings.
- **Each lens is a cheap question.** Switching costs one click and no new diagram, so you ask the question that matters at that moment instead of drawing a view per audience.

{{< insight >}}
A lens does not take anything away from the chord, it **adds a reading**. Filters (click, unfold, scope, from / to / both) decide *what* is shown; lenses decide *how it is coloured*. Combine them and one dataset serves the architect, the engineer and a colour-blind colleague.
{{< /insight >}}


{{< takeaway >}}
Scope decides *what* you see, the mode decides *what the arcs are*, the lens decides *what the colours say*. Three independent controls on one dataset.
{{< /takeaway >}}
