---
title: "Take it with you"
summary: "Every view leaves the app as a file: SVG for the 2D views, PNG for the realm, one SVG per move for a campaign."
weight: 19
paths: ["teacher"]
deeper: ["architect"]
series: true
view: "export"
date: 2026-12-10
tags: ["export", "svg", "slides", "documentation"]
---
A map that only lives in its app is a map nobody carries to the meeting. Architecture material has to travel: into a slide, a wiki page, an ADR, a printed handout. So every view of Heraldry can leave as a file.

{{< insight >}}
We did not build a deck generator. We made each view **exportable and standalone**, and left the assembling to you. The slide is yours; the picture is the model's.
{{< /insight >}}

## What leaves, and how

| View | Export | Where |
|---|---|---|
| Coupling (chord) | SVG of what is on screen | **SVG** in the view header |
| Hierarchy (wheel) | SVG of the current level | **SVG** in the view header |
| Timeline | SVG | **SVG** in the view header |
| Radar | SVG | **SVG** in the view header |
| Terrains and compare | **one** SVG with every compared terrain, side by side, each under its title | **SVG** in the view header |
| Campaign | one SVG per move, a scroll card each | **SVG** on the story card |
| 3D realm | PNG of the canvas | **PNG** in the realm panel |

The 2D buttons all sit in the same place: top right of the view header, next to the **?** and the close button.

{{< visual src="hierarchy-overview.svg" from="the-hierarchy" kind="export" caption="The hierarchy wheel, as exported: ready to drop on a slide." >}}

## What you see is what you get

The export is a **picture of the current state**, not of the whole dataset. Scope a chord to one citadel, pick a protocol, focus a card, switch to the colour-blind palette: the file carries exactly that. It is also why the views are built to reduce what they show. The filter you applied to *think* is the one that lands on the slide.

{{< visual src="chord-scope.svg" from="trade-routes" kind="export" caption="A chord scoped to one citadel's parts, exported as it stood." >}}

Two details make the files practical:

- **Standalone.** Styles are baked in and icons are embedded in the file, so it opens anywhere, with no folder of images beside it.
- **Vector.** It stays sharp on a projector and can be recoloured or annotated in any vector editor.

## Compare in one file

When you compare terrains, there is a single **SVG** button, not one per pane. It exports every terrain side by side with its name above, so the comparison that made the point in the app makes the same point on the page.

{{< visual src="sunburst.svg" from="sunburst-and-compass" kind="export" caption="Two terrains, one file." >}}

## A story as a stack of cards

A campaign exports as **one SVG per move**. Each card is a self-contained scroll: from, to, what is exchanged. Put them in a deck, a README or a handout, one per page, in order.

{{< carousel match="campaign-card-*.svg" from="one-campaign-three-lenses" caption="Psyche's pilgrimage, as the cards you would put in a deck." >}}

## Where it goes

| You want | Take |
|---|---|
| A slide in a review | the 2D SVG, scoped to the question |
| An ADR that shows its blast radius | the chord SVG, isolated on the element |
| A handout for a class | the campaign cards, one per page |
| A cover or a poster | the PNG of the realm |
| A before and after | the compare SVG |

For the classroom, these are the exports used in the exercises of the [master class]({{< relref "/masterclass" >}}).

{{< visual src="classroom.png" from="teaching-with-the-map" caption="The exports used in the exercises: chord, timeline, radar, sunburst." >}}

## What it does not do

Say it plainly, to keep expectations honest:

- **No live embed.** A view cannot be embedded in a wiki as an iframe, because that would need the app to keep shareable state on a server. Export, then insert the file.
- **No PNG for the 2D views.** They are SVG. Any vector tool or browser can rasterise them if you need a bitmap.
- **No deck, no Mermaid or PlantUML round trip.** The model remains the source of truth; the files are derived from it.

{{< takeaway >}}
Export the view you scoped to answer the question, not the whole dataset. A picture that carries its filter carries its argument.
{{< /takeaway >}}
