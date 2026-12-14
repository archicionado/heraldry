---
title: "The wheel of cards"
summary: "The hierarchy view: a circular layout to get familiar with the ecosystem, one level at a time."
weight: 6
paths: ["architect", "engineer"]
series: true
view: "hierarchy"
date: 2026-12-01
tags: ["hierarchy", "circular layout", "navigation"]
---
The classic way to show a C4 model is boxes and arrows. It reads well on a small system, then the arrows start to cross and the filters you need are the ones the diagram does not have. The **hierarchy** view takes a different route: one level of the model at a time, laid out on a wheel, with the relationships between those elements drawn in the middle.

{{< visual src="hierarchy.png" kind="screenshot" caption="The pantheon landscape as a wheel: provinces and banner-bearers as cards, their relationships as ribbons in the centre." >}}

{{< insight >}}
Hierarchy answers *what is in this ecosystem and who touches whom*, at the level you are looking at. It is where you start; [trade routes]({{< relref "trade-routes" >}}) is where you go once a relationship needs a closer look.
{{< /insight >}}

## Why a wheel?

A graph of boxes and arrows asks you to read the layout. A wheel does not have one: position carries no meaning, so attention goes to the cards and the ribbons.

- **Cards around, relationships inside.** Each element is a card with its name, kind, technology and description, so you read *what it is* without opening a panel.
- **One level at a time.** The wheel shows the elements of the current C4 level only. Complexity is cut by filtering, not by drawing less carefully.
- **Smart filtering.** Only relationships between elements that are visible are drawn, and unrelated ribbons fade out as soon as you focus on one card.
- **Stable and compact.** A circle fits a presentation slide, and the same gestures work at every level.
- **Nothing left out.** Because ribbons gather in the centre instead of crossing the page, widely used elements, a shared foundation or an observability collector, can keep all their relationships without flooding the picture (more on this in [trade routes]({{< relref "trade-routes" >}})).

## Navigating the hierarchy

| Gesture | Effect |
|---|---|
| Click a card | focus it: only the ribbons that touch it stay |
| ↗ from / ↘ to / ⇄ both | with a card focused, keep only the ribbons leaving it, only those reaching it, or both |
| Double-click a card | dive into its children, one level down |
| Breadcrumb in the header | climb back to any level |
| Hover a ribbon | source, description and target on one line |
| Palette menu in the header | recolour by house, level, craft or identity; the colour-blind switch keeps the palette and swaps in safe hues |
| SVG (top right) | export the current wheel for a slide |
| ? (top right) | a short how-to for the view |

{{< visual src="hierarchy-focus.png" kind="screenshot" caption="Olympus focused: its relationships stay, everything else fades, and the side panel lists who it talks to." >}}

With a card selected, the **from / to / both** buttons at the left of the header narrow the ribbons to those leaving it or those reaching it.

{{< visual src="hierarchy-from.png" kind="screenshot" caption="Olympus with From: only its outgoing ribbons are drawn." >}}

Diving is what makes the wheel a way to *walk* the model. Double-click Olympus and the wheel is rebuilt with its containers: the shared cache, the courier, the gateway, the planner.

{{< visual src="hierarchy-dive.png" kind="screenshot" caption="Inside Olympus, coloured by craft: six citadels, their technology, and the number of bastions they hold." >}}

Up to ten elements, cards are slices of the wheel. Beyond that, they move into two columns of callouts with leader lines, so names stay readable on a large level.

## Two views, one question each

Hierarchy and coupling are not competing: they are two ways into the same model.

| | **Hierarchy** | **Coupling** |
|---|---|---|
| Mindset | system, container, component | relationships |
| Strength | cards: context for every element | rings: layers and scope |
| You use it to | get familiar with the ecosystem and explore interactions | deep-dive and refine your understanding |
| Trade-off | gives up the rings' layering | gives up the cards |

A good session goes from one to the other: start on the wheel to learn the cast and where each element sits, then switch to [coupling]({{< relref "trade-routes" >}}) when a relationship deserves a closer look.

{{< visual src="hierarchy-overview.svg" kind="export" caption="The SVG export of the wheel, ready for a slide." >}}

{{< takeaway >}}
Use hierarchy to learn the landscape, coupling to question its relationships. The two views share the same model and complement each other.
{{< /takeaway >}}
