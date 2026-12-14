---
title: "Everyone reads the map"
summary: "A colour-blind-safe palette, shapes that do not rely on colour, and what accessibility work is still missing."
weight: 21
paths: []
deeper: ["architect", "teacher"]
series: true
view: "accessibility"
date: 2026-12-10
tags: ["accessibility", "colour", "palette"]
---
A map that only works if you see every colour is a map for some of your audience. About one man in twelve, and far fewer women, has a colour-vision deficiency, and a projector in a bright room makes everyone a little colour-blind. If the toolkit is meant to teach and to decide in a room, the palette has to survive that.

{{< insight >}}
Colour should **carry meaning, not be the only carrier**. Whatever a colour says, something else must say it too: a shape, a lightness, a label.
{{< /insight >}}

## One switch, every palette

The header palette menu ([chapter 4]({{< relref "the-land" >}})) holds a global **colour-blind** switch. It does not add a fifth palette: it re-paints whichever palette is active (house, level, craft or identity) with safe hues. The question you asked the map stays the same, only the paint changes.

{{< visual from="the-land" src="palettes.webm" kind="clip" caption="The palettes on the same land; the colour-blind switch sits below them." >}}

The safe hues come from the **Okabe-Ito** palette, designed to stay distinguishable under the common forms of colour blindness. Each top-level system gets one hue; its children are lighter at the first depth and darker below, so **depth reads from lightness, not from hue**. External systems stay grey. The "by house" palette was also softened, with lower saturation, because the brand colours were too abrasive on a large land.

## It follows you

The switch is not a feature of one view. It applies to the land, to the hierarchy cards, to the chronicle timeline and to the [chord and its lenses]({{< relref "chord-lenses" >}}), and the [exports]({{< relref "take-it-with-you" >}}) carry the palette that was on when you pressed the button. A slide made with the safe palette stays safe once it leaves the tool.

## Not by colour alone

The land does not depend on hue to tell things apart. Shapes mirror the DSL ([chapter 4]({{< relref "the-land" >}})): a database is a vault, not a mere grey box, whatever its colour. Selection opens a panel with text. And because lightness carries depth, the map stays legible in **grayscale**, which is also what a monochrome print gives you.

## What it does not do

Honesty matters here. The work was scoped to the palette, on purpose: there is no keyboard-first navigation of the land, no reduced-motion mode for the entering animation (it has a *Skip* button, not a setting), and no screen-reader description of the 3D scene. A categorical palette also tops out at around eight distinguishable hues, so with more top-level systems hues repeat and the tint ladder and shield partition keep neighbours apart.

If you present to a mixed audience, switch the palette on before the talk, and keep the labels on. If you need more than that, it is a fair gap to raise.

{{< takeaway >}}
One switch re-paints every palette with Okabe-Ito hues, depth reads from lightness, shapes and names back up colour, and the exports keep the choice. Keyboard, reduced-motion and screen-reader support are not there yet.
{{< /takeaway >}}
