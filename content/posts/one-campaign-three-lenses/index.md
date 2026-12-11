---
title: "One campaign, three lenses"
summary: "A dynamic view told three ways: live in the 3D world, as a flipbook of scroll cards, and through OTLP telemetry."
weight: 13
paths: []
deeper: ["teacher", "engineer"]
series: true
view: "campaigns"
date: 2026-11-24
tags: ["campaign", "dynamic view", "otlp"]
---
A C4 dynamic view is a story: step one calls step two. Heraldry calls it a **campaign**, a journey with ordered moves. The pantheon has two: *Psyche's pilgrimage* (seven moves) and *Zeus' round from the summit* (five).

{{< insight >}}
One model, three media: **live** for the room, **flipbook** for the reader, **telemetry** for the toolchain.
{{< /insight >}}

## Lens 1: live in the world

Start a campaign and a player bar appears: ⏮ ❚❚ ⏭ ↻ and a scrubbable slider. The speed (0.5×, 1×, 2×) sits in a submenu of the play button. Caravans travel along the routes, one move at a time. Pause to talk, rewind to answer *wait, what happened before that?*

{{< visual src="campaign-live.webm" kind="clip" caption="A campaign playing in the world: caravans move one step at a time." >}}

## Lens 2: the flipbook

Each move is a **scroll card**: from, to, what is exchanged. Read it as a flipbook, at your own pace, without a 3D context. It is the right shape for onboarding and for documentation that has to survive a printer.

{{< carousel match="campaign-card-*.svg" caption="Psyche's pilgrimage as a flipbook: one exported SVG card per move. Use the arrows or swipe." >}}

## Lens 3: telemetry

A campaign is also a **trace**. Heraldry exports it as OpenTelemetry (OTLP): moves become spans, elements become services. Send it to your Aspire dashboard and the model's story appears next to real telemetry.

{{< visual src="campaign-otlp.png" caption="The same campaign as a trace in the dashboard." todo="Screenshot: Aspire dashboard (AppHost) ▸ Traces ▸ the 'campaign' trace after playing a campaign." >}}

That is the loop the discipline needs: the architecture says what *should* happen, telemetry says what *does*.

{{< takeaway >}}
Write the narrative once, as a dynamic view, and publish it in every medium your audience uses.
{{< /takeaway >}}

{{< sources >}}
- [The Art of Spiking](https://archicionado.com/p/spike2): learn by building a throw-away proof.
- [AppHost is da new composition root](https://archicionado.com/p/apphost-is-da-new-composition-root/): one place that wires the whole system together.
{{< /sources >}}
