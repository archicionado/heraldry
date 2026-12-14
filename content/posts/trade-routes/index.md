---
title: "Trade routes"
summary: "Why a chord diagram, how rings scope it, and how filters reduce mental load."
weight: 7
paths: ["architect", "engineer"]
series: true
view: "chord"
date: 2026-11-24
tags: ["chord", "coupling", "relationships"]
---
Who talks to whom, and how much? Relationships are where visual explanations tend to break down. In 3D, routes are beautiful but, at scale, a tangle. In 2D, box-and-arrow diagrams read well until they do not: friendly readability does not scale, which is one of the reasons we moved away from Structurizr for exploration. The **coupling** view answers with a chord diagram: elements around a ring, relationships as ribbons. It pairs with the [hierarchy view]({{< relref "the-hierarchy" >}}), which is the gentler way to get familiar with the landscape first.

{{< visual src="chord.svg" kind="export" caption="The coupling chord of the pantheon landscape: nine arcs, eleven relationships." >}}

{{< insight >}}
A chord gives you the **routing** of relationships without geometry. Position is meaningless, so attention goes to thickness, colour and who is connected.
{{< /insight >}}

## Why a chord?

It pays to be curious about how other people and other domains surface insights from data and convey information. One of our main inspirations is the [D3.js](https://d3js.org/) library and its gallery; another is the remarkable work of [Nadieh Bremer](https://www.visualcinnamon.com/). Node-link diagrams, matrices and sankeys have their merits too, but the chord fit our question best (the [annex]({{< relref "trade-routes-annex" >}}) draws all three on the same data). Eye candy is not just for looking at: it serves a purpose, which is to lighten the mental load of anyone making sense of a complex dataset. The chord suits architecture because:

- arcs are the **elements at the current C4 level**, so it respects the zoom you are at;
- ribbons are **aggregated relationships**, weighted by count;
- it is compact, circular and legible at presentation size.

## Complete without the noise

A familiar reflex when drawing a box-and-arrow diagram: *"I will not show that relationship, it would flood the whole picture."* The dependency on a foundation layer, or on a system used everywhere such as the OpenTelemetry collector, is the typical victim. Draw it and the graph turns into a hairball; leave it out and the graph is no longer accurate. Either way, the diagram stops being a faithful view of the model.

Leaving it out is tempting, because it is invisible: nobody sees the relationship that was never drawn. But it has two costs that only show later.

- **The model is no longer accurate.** To spare the picture, you thin the model: no relationship from each service to the OpenTelemetry collector, perhaps one note somewhere instead. That is done on purpose, to lighten the mental load, yet it bends the source of truth to suit one downstream view. Shaping the model for the visualization is an anti-pattern: the next consumer (a query, an agent, a compliance review) inherits a model that says less than reality.
- **You can no longer spot the exception.** Take ten containers that all export telemetry, and one that does not. If the relationship is materialized for none of them, the one that plays alone is indistinguishable from the nine that do. If it is materialized for all ten, the absence of one is a fact you can read.

A chord removes the dilemma:

- **Every relationship stays in the model**, so nothing is sacrificed to keep the picture tidy.
- **A hub is one thick, identifiable ribbon bundle** instead of dozens of crossing lines, and you can spot it at a glance.
- **Isolating an element is one click**, so the hub's blast radius appears when you ask for it and fades when you do not.

The diagram stays clear and the dataset stays truthful: the accuracy of the model no longer depends on what you dare to draw. Model every relationship, and let the view do the filtering: the hub is one bundle, and the single container missing from it is the gap that stands out, instead of disappearing with the other omissions.

## The ring is the scope

The outer ring is not a frame, it is a **control**. The gestures are few and consistent:

| Gesture | Effect |
|---|---|
| Click an arc | keep only the ribbons of that element (blast radius) |
| Double-click an arc | unfold it into its parts |
| Click the outer arc | fold back |
| Ctrl + double-click | scope the chord to a subtree; other elements wrap into twin arcs |
| Click a ribbon | list every relationship it carries in the right panel (wheel over it pages the tooltip) |
| ↗ from / ↘ to / ⇄ both | with an arc selected, keep only the ribbons leaving it, only those reaching it, or both |

A breadcrumb tracks the stack and **Esc** unstacks it. You can go deep without getting lost, and come back without effort.

{{< visual src="chord-from.png" kind="screenshot" caption="Olympus selected, From: only the ribbons leaving Olympus remain, the others fade. To keeps those reaching it, Both restores them all." >}}

{{< visual src="chord-to.png" kind="screenshot" caption="The same arc with To: only the ribbons that reach Olympus." >}}

{{< visual src="chord-unfold.webm" kind="clip" caption="Click to isolate, double-click to unfold, Esc to come back." >}}

### Two ways to go deeper

Both gestures start the same way, with a double-click on a province, but they answer different questions. Here they are on two citadels: **Pythia API** (Asphodel) and **Athena Planner** (Olympus).

**Zoom in twice** keeps the whole landscape in view. The province unfolds into its citadels, the citadel unfolds into its bastions, and everything else stays around the ring: you see the parts *and* who they talk to out there.

{{< visual src="chord-zoom.svg" kind="export" caption="Zoom in twice: Pythia API's bastions (Resolvers, Data Loader) and Athena Planner's bastions (Strategy Engine, Plan Endpoint, Advice Client) join the ring, the rest of the land stays around them." >}}

**Ctrl + zoom in** is a scope. Ctrl + double-click on the citadel throws the rest away: only its parts keep a labelled arc, and what is left wraps into stacked arcs on the outside.

{{< visual src="chord-scope.svg" kind="export" caption="Ctrl + zoom in: the chord is scoped to the citadel's parts, every other element wraps into stacked arcs around them." >}}

The stacked arcs **mirror the hierarchy**. The number of arcs in a stack tells you how far up the element lives, so you can read who a part is talking to without opening anything:

| Arcs in the stack | Level | Reads as |
|---|---|---|
| 1 | same level as the scope | a bastion talking to a **bastion** of the same citadel |
| 2 | one level up | a bastion talking to **another citadel** (Pythia API's Data Loader writing to the Warehouse) |
| 3 | two levels up | a bastion talking to **another province** (Pythia API's Resolvers answering Zeus) |

Coloured stacks are connected to the scope; grey, unlabelled ones are not. A ribbon that lands on a double arc is a cross-citadel call, one that lands on a triple arc crosses a province boundary or reaches a banner-bearer, and both are now explicit rather than implied.

{{< insight >}}
Zoom in to see **where a part sits** in the landscape. Ctrl + zoom to see **what it does** on its own.
{{< /insight >}}

## Reading a ribbon in full

A ribbon aggregates several relationships, and the tooltip only has room for a few. Hover and **scroll the mouse wheel** to page through them; **click** the ribbon and the right panel lists every relationship it carries, with the same shields and colours as the tooltip.

{{< visual src="chord-ribbon-list.png" kind="screenshot" caption="The ribbon between Zeus Gateway and Athena Planner, listed in the right panel." >}}

The arcs and the colours are not fixed either: the [next chapter]({{< relref "chord-lenses" >}}) changes what the arcs *are* (elements, technologies, protocols) and what the colours *say*.

## Less is readable

Lenses aside, the chord has an **SVG export** for slides, and a **?** button in the header that recalls the gestures. Unrelated elements are grey and unlabelled, so what you see is only what is relevant. Every filter is a way to reduce mental load, not to add controls.

{{< takeaway >}}
Pick the visual encoding that matches the question. For routing, a chord plus a scoping ring is a strong answer to the hairball.
{{< /takeaway >}}

{{< sources >}}
- [Nadieh Bremer's Visual Cinnamon](https://www.visualcinnamon.com/): data visualisation as craft and storytelling.
- [The D3.js gallery](https://d3js.org/): a catalogue of ways to let data show its shape.
{{< /sources >}}
